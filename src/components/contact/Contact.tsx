import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { contact, socials } from '../../data/portfolio'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { GlassCard } from '../ui/GlassCard'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const email = socials.find((link) => link.id === 'email')!
const github = socials.find((link) => link.id === 'github')!
const linkedin = socials.find((link) => link.id === 'linkedin')!
const resume = socials.find((link) => link.id === 'resume')!
const emailAddress = email.href.replace('mailto:', '')

export function Contact() {
  const [copied, setCopied] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timeout.current) clearTimeout(timeout.current)
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopied(true)
      if (timeout.current) clearTimeout(timeout.current)
      timeout.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const methods = [
    {
      id: 'email',
      icon: <Mail className="size-4" aria-hidden="true" />,
      label: 'Email',
      value: emailAddress,
      href: email.href,
      action: undefined,
    },
    {
      id: 'linkedin',
      icon: <LinkedInIcon className="size-4" />,
      label: 'LinkedIn',
      value: 'saurabh-bhusare',
      href: linkedin.href,
      action: <ArrowUpRight className="size-3.5 text-faint" aria-hidden="true" />,
    },
    {
      id: 'github',
      icon: <GitHubIcon className="size-4" />,
      label: 'GitHub',
      value: 'saurabh876724',
      href: github.href,
      action: <ArrowUpRight className="size-3.5 text-faint" aria-hidden="true" />,
    },
    {
      id: 'resume',
      icon: <Download className="size-4" aria-hidden="true" />,
      label: 'Resume',
      value: 'Saurabh_Bhusare_Resume_Final.pdf',
      href: resume.href,
      action: <Download className="size-3.5 text-faint" aria-hidden="true" />,
    },
  ]

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={contact.heading}
      description={contact.copy}
    >
      <Reveal>
        <GlassCard className="p-6 sm:p-8">
          <ul className="grid gap-3 sm:grid-cols-2">
            {methods.map((method) => (
              <li key={method.id}>
                <a
                  href={method.href}
                  {...(method.id === 'resume' ? { download: true } : {})}
                  {...(method.id === 'linkedin' || method.id === 'github' ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex items-center gap-3 rounded-md border border-border-subtle bg-background/50 px-4 py-3 transition-colors hover:border-accent/40 hover:bg-elevated"
                >
                  <span className="text-muted transition-colors group-hover:text-accent">{method.icon}</span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-faint">{method.label}</span>
                    <span className="block truncate text-sm text-foreground">{method.value}</span>
                  </span>
                  <span className="ml-auto">{method.action}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
            <a
              href={email.href}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent-bright"
            >
              <Mail className="size-4" aria-hidden="true" />
              Send email
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-border-strong px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/50"
            >
              {copied ? <Check className="size-4 text-emerald-400" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span role="status" aria-live="polite" className="text-xs text-faint">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>
        </GlassCard>
      </Reveal>
    </Section>
  )
}
