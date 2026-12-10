import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bot, Loader2, Send, Sparkles, X } from 'lucide-react'
import { cn } from '../lib/cn'

interface ChatMessage {
  role: 'user' | 'assistant'
  text: string
}

const STARTERS = [
  'Tell me about MechPulse AI',
  "What is Saurabh's core tech stack?",
  'Summarize his internship & hackathons',
  'What 2027 roles is he targeting?',
]

const MAX_MESSAGE = 500
const MAX_HISTORY = 6

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const reduceMotion = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  // Ctrl/Cmd+K toggles, Escape closes.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((o) => !o)
      } else if (event.key === 'Escape' && open) {
        close()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, close])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages, loading])

  async function send(text: string) {
    const message = text.trim()
    if (!message || loading) return
    const history = messages.slice(-MAX_HISTORY).map((m) => ({ role: m.role, text: m.text.slice(0, 1000) }))
    setMessages((prev) => [...prev, { role: 'user', text: message }])
    setInput('')
    setError(null)
    setLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history }),
      })
      const data = (await response.json().catch(() => ({}))) as { reply?: string; error?: string }
      if (!response.ok) {
        setError(
          response.status === 429
            ? 'The assistant is busy right now. Please try again in a minute.'
            : response.status === 503
              ? 'The assistant is not configured. Please reach out by email or LinkedIn.'
              : 'Something went wrong. Please try again shortly.',
        )
        return
      }
      if (data.reply) setMessages((prev) => [...prev, { role: 'assistant', text: data.reply! }])
    } catch {
      setError('Could not reach the assistant. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    void send(input)
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[60] sm:bottom-6 sm:right-6">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => (open ? close() : setOpen(true))}
          aria-expanded={open}
          aria-controls="assistant-panel"
          aria-keyshortcuts="Control+K Meta+K"
          className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2.5 text-sm text-foreground shadow-card transition-colors hover:border-accent/50 hover:bg-elevated"
        >
          <Sparkles className="size-4 text-accent" aria-hidden="true" />
          Ask AI
          <kbd className="hidden rounded border border-border-subtle px-1.5 font-mono text-[10px] text-faint sm:inline">⌘K</kbd>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="assistant-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="false"
            aria-label="Ask Saurabh's AI assistant"
            className="fixed bottom-20 right-4 z-[60] flex max-h-[70vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-card sm:bottom-24 sm:right-6 sm:w-[26rem]"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
              <div>
                <p className="font-display text-sm font-semibold text-foreground">Ask Saurabh's AI</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-faint">Grounded in Verified Resume Data</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close assistant"
                className="inline-flex size-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-elevated hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </header>

            <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3" aria-live="polite">
              {messages.length === 0 && (
                <div className="space-y-2">
                  <p className="text-xs text-muted">Recruiter quick starts:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTERS.map((starter) => (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => void send(starter)}
                        className="rounded-full border border-border-subtle px-2.5 py-1 text-left text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                      >
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((message, i) => (
                <div
                  key={`${message.role}-${i}`}
                  className={cn(
                    'max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2 text-sm leading-relaxed',
                    message.role === 'user'
                      ? 'ml-auto border border-accent/25 bg-accent/10 text-foreground'
                      : 'border border-border-subtle bg-background/60 text-muted',
                  )}
                >
                  {message.text}
                </div>
              ))}
              {loading && (
                <p className="flex items-center gap-2 text-xs text-faint">
                  <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                  Thinking…
                </p>
              )}
              {error && (
                <p role="alert" className="rounded-md border border-rose-400/30 bg-rose-400/5 px-3 py-2 text-xs text-rose-300">
                  {error}
                </p>
              )}
            </div>

            <form onSubmit={onSubmit} className="border-t border-border-subtle p-3">
              <div className="flex items-center gap-2">
                <label htmlFor="assistant-input" className="sr-only">
                  Your question
                </label>
                <input
                  id="assistant-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value.slice(0, MAX_MESSAGE))}
                  maxLength={MAX_MESSAGE}
                  placeholder="Ask about projects, stack or roles…"
                  className="min-w-0 flex-1 rounded-md border border-border-subtle bg-background/60 px-3 py-2 text-sm text-foreground placeholder:text-faint focus:border-accent/50 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-accent text-background transition-colors hover:bg-accent-bright disabled:opacity-40"
                >
                  {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
                </button>
              </div>
              <p className="mt-2 flex items-start gap-1.5 text-[10px] leading-snug text-faint">
                <Bot className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
                Messages are sent to Google Gemini to generate answers. Nothing is stored, and conversations are not saved.
                Please don't share sensitive information.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
