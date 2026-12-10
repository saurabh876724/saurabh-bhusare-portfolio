// Zero-dependency production server: serves dist/ and proxies grounded chat to Gemini.
// Run after `npm run build` with `npm start` (node server.mjs).
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))

// Load .env (Node >= 20.12 built-in, zero dependencies). Real environment variables win.
const ENV_FILE = path.join(ROOT, '.env')
if (existsSync(ENV_FILE)) {
  try {
    process.loadEnvFile(ENV_FILE)
  } catch {
    console.warn('Could not parse .env - continuing with environment variables only.')
  }
}
const DIST = path.join(ROOT, 'dist')
const KNOWLEDGE_FILE = path.join(ROOT, 'src', 'data', 'portfolio-knowledge.json')
const PORT = Number(process.env.SERVER_PORT || process.env.PORT || 3000)
const HOST = '0.0.0.0'

// Test hook: override only to point at a mock upstream in automated tests.
const GEMINI_API_BASE = process.env.GEMINI_API_BASE_URL || 'https://generativelanguage.googleapis.com'
const PRIMARY_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash'
const FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.5-flash-lite'

const MAX_BODY_BYTES = 8 * 1024
const MAX_MESSAGE_CHARS = 500
const MAX_HISTORY_TURNS = 6
const MAX_HISTORY_TEXT_CHARS = 1000
const RATE_LIMIT_MAX = 15
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_MAP_MAX_ENTRIES = 10_000
const UPSTREAM_TIMEOUT_MS = 20_000

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.map': 'application/json; charset=utf-8',
}

function securityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
  )
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(body)
}

// ---- Knowledge (single source of truth shared with the React app) ----
let knowledge = null
async function loadKnowledge() {
  knowledge = JSON.parse(await readFile(KNOWLEDGE_FILE, 'utf8'))
  return knowledge
}

function buildSystemInstruction(k) {
  const projects = k.projects
    .map((p, i) => {
      const repo = p.repo ? ` Repository: ${p.repo}.` : ' No public repository.'
      const metrics = p.verifiedMetrics.length ? ` Verified metrics: ${p.verifiedMetrics.join('; ')}.` : ''
      return `${i + 1}. ${p.title} - ${p.summary} Stack: ${p.stack.join(', ')}.${metrics}${repo}`
    })
    .join('\n')
  const skills = Object.entries(k.skills)
    .map(([group, list]) => `${group}: ${list.join(', ')}`)
    .join(' | ')
  const certs = k.certifications.map((c) => `${c.name} (${c.issuer}, ${c.kind})`).join('; ')

  return [
    `You are the portfolio assistant for ${k.identity.name}, a ${k.identity.role} based in ${k.identity.location}.`,
    'Answer ONLY using the verified facts below. If something is not covered, say you do not have that information and point the visitor to email, LinkedIn or GitHub.',
    'Never invent metrics, employers, live URLs, certifications, dates or personal details. No project has a live demo URL; projects run locally.',
    `EDUCATION: ${k.education.degree} at ${k.education.institute}, ${k.education.location}. Expected graduation ${k.education.graduationYear}, CGPA ${k.education.cgpa}.`,
    `INTERNSHIP: ${k.internship.role} at ${k.internship.company} (${k.internship.period}). ${k.internship.work.join('; ')}.`,
    `PROJECTS:\n${projects}`,
    `SKILLS: ${skills}`,
    `ACHIEVEMENTS: ${k.achievements.join('; ')}.`,
    `COURSES & CERTIFICATIONS: ${certs}.`,
    `SEEKING: ${k.identity.seeking}.`,
    `CONTACT: ${k.identity.email}, ${k.identity.linkedin}, ${k.identity.github}, resume PDF at /${k.identity.resume}.`,
    `RULE: ${k.rules.sihWording}`,
    'Politely decline unrelated requests (general coding homework, trivia, anything not about Saurabh) in one short sentence and steer back to his projects, tech stack or 2027 roles.',
    'Keep answers concise and recruiter-friendly: 2-4 short sentences or compact bullets. Plain text only.',
  ].join('\n\n')
}

// ---- Rate limiting (bounded, in-memory, per IP) ----
const rateBuckets = new Map()

function isRateLimited(ip) {
  const now = Date.now()
  const bucket = rateBuckets.get(ip)
  if (!bucket || now - bucket.start >= RATE_LIMIT_WINDOW_MS) {
    if (!bucket && rateBuckets.size >= RATE_MAP_MAX_ENTRIES) pruneRateBuckets(now)
    rateBuckets.set(ip, { start: now, count: 1 })
    return false
  }
  bucket.count += 1
  return bucket.count > RATE_LIMIT_MAX
}

function pruneRateBuckets(now) {
  for (const [ip, bucket] of rateBuckets) {
    if (now - bucket.start >= RATE_LIMIT_WINDOW_MS) rateBuckets.delete(ip)
  }
  // Still full after pruning expired entries: drop oldest insertions to stay bounded.
  while (rateBuckets.size >= RATE_MAP_MAX_ENTRIES) {
    const oldest = rateBuckets.keys().next().value
    rateBuckets.delete(oldest)
  }
}

const pruneTimer = setInterval(() => pruneRateBuckets(Date.now()), RATE_LIMIT_WINDOW_MS)
pruneTimer.unref()

// ---- Request helpers ----
// Bodies over MAX_BODY_BYTES are drained (not stored) so the client still gets a
// clean 413; only beyond the hard ceiling is the socket destroyed.
const HARD_BODY_LIMIT = 64 * 1024

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    let overflow = false
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) overflow = true
      if (!overflow) chunks.push(chunk)
      if (size > HARD_BODY_LIMIT) {
        reject(Object.assign(new Error('payload too large'), { status: 413 }))
        req.destroy()
      }
    })
    req.on('end', () => {
      if (overflow) reject(Object.assign(new Error('payload too large'), { status: 413 }))
      else resolve(Buffer.concat(chunks).toString('utf8'))
    })
    req.on('error', reject)
  })
}

const stripControl = (text) => text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')

function validateChatPayload(raw) {
  let data
  try {
    data = JSON.parse(raw)
  } catch {
    return { error: 'Invalid JSON body.' }
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return { error: 'Body must be a JSON object.' }

  if (typeof data.message !== 'string') return { error: '"message" is required.' }
  const message = stripControl(data.message).trim()
  if (!message) return { error: '"message" must not be empty.' }
  if (message.length > MAX_MESSAGE_CHARS) return { error: `"message" must be at most ${MAX_MESSAGE_CHARS} characters.` }

  // History is untrusted context: shape-checked, length-capped and sanitized.
  let history = []
  if (data.history !== undefined) {
    if (!Array.isArray(data.history)) return { error: '"history" must be an array.' }
    if (data.history.length > MAX_HISTORY_TURNS) return { error: `"history" may contain at most ${MAX_HISTORY_TURNS} turns.` }
    for (const turn of data.history) {
      if (typeof turn !== 'object' || turn === null) return { error: 'Each history turn must be an object.' }
      if (turn.role !== 'user' && turn.role !== 'assistant') return { error: 'History roles must be "user" or "assistant".' }
      if (typeof turn.text !== 'string') return { error: 'History text must be a string.' }
      const text = stripControl(turn.text).trim()
      if (!text) return { error: 'History text must not be empty.' }
      if (text.length > MAX_HISTORY_TEXT_CHARS) return { error: `History text must be at most ${MAX_HISTORY_TEXT_CHARS} characters.` }
      history.push({ role: turn.role, text })
    }
  }
  return { message, history }
}

// ---- Gemini ----
async function callGemini(model, contents, systemInstruction, apiKey) {
  const response = await fetch(`${GEMINI_API_BASE}/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: systemInstruction }] }, contents }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  })
  if (!response.ok) return { ok: false, status: response.status }
  const data = await response.json()
  const text = (data.candidates?.[0]?.content?.parts ?? [])
    .map((part) => part.text ?? '')
    .join('')
    .trim()
  if (!text) return { ok: false, status: 502 }
  return { ok: true, text }
}

async function handleChat(req, res) {
  const ip = req.socket.remoteAddress || 'unknown'
  if (isRateLimited(ip)) {
    res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)))
    sendJson(res, 429, { error: 'Too many requests. Please wait a minute and try again.' })
    return
  }

  let raw
  try {
    raw = await readBody(req)
  } catch (error) {
    if (error.status === 413) sendJson(res, 413, { error: 'Request body too large (max 8 KB).' })
    else sendJson(res, 400, { error: 'Could not read request body.' })
    return
  }

  const parsed = validateChatPayload(raw)
  if (parsed.error) {
    sendJson(res, 400, { error: parsed.error })
    return
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    sendJson(res, 503, { error: 'The assistant is not configured right now. Please use email or LinkedIn instead.' })
    return
  }

  const contents = [
    ...parsed.history.map((turn) => ({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.text }],
    })),
    { role: 'user', parts: [{ text: parsed.message }] },
  ]
  const systemInstruction = buildSystemInstruction(knowledge)

  try {
    let result = await callGemini(PRIMARY_MODEL, contents, systemInstruction, apiKey)
    if (!result.ok && result.status === 429) {
      result = await callGemini(FALLBACK_MODEL, contents, systemInstruction, apiKey)
    }
    if (result.ok) {
      sendJson(res, 200, { reply: result.text })
    } else if (result.status === 429) {
      sendJson(res, 429, { error: 'The assistant is busy right now. Please try again in a minute.' })
    } else {
      sendJson(res, 502, { error: 'The assistant could not answer right now. Please try again shortly.' })
    }
  } catch (error) {
    if (error.name === 'TimeoutError' || error.name === 'AbortError') {
      sendJson(res, 504, { error: 'The assistant took too long to respond. Please try again.' })
    } else {
      console.error('chat upstream error:', error.name)
      sendJson(res, 502, { error: 'The assistant is unavailable right now. Please try again shortly.' })
    }
  }
}

// ---- Static files ----
async function serveStatic(req, res, pathname) {
  let decoded
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Bad request')
    return
  }

  const safePath = path.normalize(decoded).replace(/^(\.\.[/\\])+/, '')
  let filePath = path.join(DIST, safePath)
  if (!filePath.startsWith(DIST + path.sep) && filePath !== DIST) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Forbidden')
    return
  }
  if (decoded.endsWith('/')) filePath = path.join(filePath, 'index.html')

  const ext = path.extname(filePath).toLowerCase()
  try {
    const info = await stat(filePath)
    if (!info.isFile()) throw new Error('not a file')
  } catch {
    // SPA fallback only for extension-less routes; missing assets stay 404.
    if (ext) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }
    filePath = path.join(DIST, 'index.html')
    try {
      await stat(filePath)
    } catch {
      res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Site not built. Run "npm run build" first.')
      return
    }
  }

  const finalExt = path.extname(filePath).toLowerCase()
  const body = await readFile(filePath)
  res.writeHead(200, {
    'Content-Type': MIME[finalExt] || 'application/octet-stream',
    'Cache-Control': finalExt === '.html' ? 'no-cache' : 'public, max-age=3600',
  })
  res.end(body)
}

// ---- Server ----
const server = createServer(async (req, res) => {
  securityHeaders(res)
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`)
  const pathname = url.pathname

  if (pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, { status: 'ok', configured: Boolean(process.env.GEMINI_API_KEY) })
    return
  }
  if (pathname === '/api/chat' && req.method === 'POST') {
    await handleChat(req, res)
    return
  }
  if (pathname.startsWith('/api/')) {
    sendJson(res, 404, { error: 'Unknown API route.' })
    return
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' })
    res.end('Method not allowed')
    return
  }
  try {
    await serveStatic(req, res, pathname)
  } catch (error) {
    console.error('static error:', error.code ?? error.name)
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Internal error')
  }
})

function shutdown(signal) {
  console.log(`${signal} received, shutting down`)
  clearInterval(pruneTimer)
  server.close(() => process.exit(0))
  setTimeout(() => process.exit(0), 5000).unref()
}
process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))

loadKnowledge()
  .then(() => {
    if (!existsSync(DIST)) console.warn('dist/ not found - run "npm run build" before serving.')
    server.listen(PORT, HOST, () => {
      console.log(`listening on http://${HOST}:${PORT} (gemini configured: ${Boolean(process.env.GEMINI_API_KEY)})`)
      const memory = process.memoryUsage()
      console.log(`memory: rss ${Math.round(memory.rss / 1048576)} MB, heapUsed ${Math.round(memory.heapUsed / 1048576)} MB`)
    })
  })
  .catch((error) => {
    console.error('Failed to start:', error.message)
    process.exit(1)
  })
