// Typed access to the canonical knowledge JSON shared by the UI and server.mjs.
import knowledgeJson from './portfolio-knowledge.json'

export interface KnowledgeIdentity {
  name: string
  role: string
  location: string
  email: string
  github: string
  linkedin: string
  resume: string
  seeking: string
}

export interface KnowledgeProject {
  title: string
  summary: string
  stack: string[]
  verifiedMetrics: string[]
  repo: string | null
}

export interface PortfolioKnowledge {
  identity: KnowledgeIdentity
  education: {
    degree: string
    institute: string
    location: string
    graduationYear: number
    cgpa: string
  }
  internship: { company: string; role: string; period: string; work: string[]; tech: string[] }
  projects: KnowledgeProject[]
  skills: Record<string, string[]>
  achievements: string[]
  certifications: { name: string; issuer: string; kind: string }[]
  rules: Record<string, string>
}

function assertString(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.length === 0) throw new Error(`portfolio-knowledge.json: "${field}" must be a non-empty string`)
  return value
}

function assertStringArray(value: unknown, field: string): string[] {
  if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) {
    throw new Error(`portfolio-knowledge.json: "${field}" must be an array of strings`)
  }
  return value as string[]
}

// Minimal runtime validation - fails fast at import time if the JSON drifts from the shape.
const raw = knowledgeJson as unknown as Record<string, unknown>
assertString((raw.identity as Record<string, unknown>)?.name, 'identity.name')
assertString((raw.education as Record<string, unknown>)?.cgpa, 'education.cgpa')
assertStringArray((raw.achievements), 'achievements')
if (!Array.isArray(raw.projects) || raw.projects.length === 0) throw new Error('portfolio-knowledge.json: "projects" must be a non-empty array')

export const portfolioKnowledge = knowledgeJson as PortfolioKnowledge
