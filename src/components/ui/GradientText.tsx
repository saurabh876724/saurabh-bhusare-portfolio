import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface GradientTextProps {
  children: ReactNode
  className?: string
  as?: 'span' | 'h1' | 'h2' | 'p'
}

export function GradientText({ children, className, as: Tag = 'span' }: GradientTextProps) {
  return (
    <Tag
      className={cn(
        'bg-gradient-to-r from-accent via-accent-bright to-violet bg-clip-text text-transparent',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
