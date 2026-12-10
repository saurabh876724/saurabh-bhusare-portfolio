import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  interactive?: boolean
}

export function GlassCard({ children, className, interactive = false, ...rest }: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border-subtle bg-surface/80 shadow-card backdrop-blur-sm',
        interactive &&
          'transition-[border-color,background-color,transform] duration-base ease-out-soft hover:-translate-y-0.5 hover:border-border-strong hover:bg-elevated/90',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
