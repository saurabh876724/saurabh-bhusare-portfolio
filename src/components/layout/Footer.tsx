import { ArrowUp, Mail } from 'lucide-react'
import { personal, socials } from '../../data/portfolio'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'

const github = socials.find((link) => link.id === 'github')!
const linkedin = socials.find((link) => link.id === 'linkedin')!
const email = socials.find((link) => link.id === 'email')!

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-medium text-foreground">{personal.name}</p>
          <p className="mt-0.5 font-mono text-[11px] text-faint">{personal.role}</p>
        </div>

        <div className="flex items-center gap-1">
          <a href={github.href} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-foreground">
            <GitHubIcon className="size-4" />
          </a>
          <a href={linkedin.href} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-foreground">
            <LinkedInIcon className="size-4" />
          </a>
          <a href={email.href} aria-label="Send email" className="rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-foreground">
            <Mail className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="ml-1 rounded-md border border-border-subtle p-2 text-muted transition-colors hover:border-accent/40 hover:text-foreground"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="border-t border-border-subtle">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4 text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Designed and developed with React, TypeScript and curiosity.</p>
          <p>© {year} {personal.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
