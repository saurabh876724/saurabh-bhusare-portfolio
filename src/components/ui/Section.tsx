import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
  eyebrow?: string
  title?: string
  description?: string
  as?: 'section' | 'footer'
}

export function Section({ id, children, className, eyebrow, title, description, as: Tag = 'section' }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <Tag
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn('relative mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20 sm:px-8 sm:py-28', className)}
    >
      {(eyebrow || title || description) && (
        <header className="mb-12 max-w-2xl sm:mb-16">
          {eyebrow && (
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          )}
          {title && (
            <h2 id={headingId} className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
          )}
          {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
        </header>
      )}
      {children}
    </Tag>
  )
}
