import { useRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
  strength?: number
}

// Framer Motion redefines animation/drag handlers with incompatible signatures, so they are excluded here.
type ConflictingProps = 'className' | 'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragStart' | 'onDragEnd'

type MagneticButtonProps = BaseProps &
  (
    | ({ as?: 'button' } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, ConflictingProps>)
    | ({ as: 'a' } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, ConflictingProps>)
  )

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-background hover:bg-accent-bright border border-transparent font-medium',
  secondary:
    'border border-border-strong bg-surface/60 text-foreground hover:border-accent/50 hover:bg-elevated',
  ghost: 'border border-transparent text-muted hover:text-foreground hover:bg-surface',
}

export function MagneticButton(props: MagneticButtonProps) {
  const { children, variant = 'primary', className, strength = 4, ...rest } = props
  const ref = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 20 })
  const y = useSpring(my, { stiffness: 260, damping: 20 })

  function handlePointerMove(event: PointerEvent) {
    if (reduceMotion || !ref.current || !window.matchMedia('(pointer: fine)').matches) return
    const rect = ref.current.getBoundingClientRect()
    mx.set(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2)
    my.set(((event.clientY - rect.top) / rect.height - 0.5) * strength * 2)
  }

  function handlePointerLeave() {
    mx.set(0)
    my.set(0)
  }

  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm',
    'transition-colors duration-fast ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
    variants[variant],
    className,
  )

  const motionProps = {
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    style: reduceMotion ? undefined : { x, y },
  }

  if (rest.as === 'a') {
    const { as: _as, ...anchorProps } = rest
    return (
      <motion.a ref={(node) => { ref.current = node }} className={classes} {...motionProps} {...anchorProps}>
        {children}
      </motion.a>
    )
  }

  const { as: _as, ...buttonProps } = rest
  return (
    <motion.button ref={(node) => { ref.current = node }} className={classes} {...motionProps} {...buttonProps}>
      {children}
    </motion.button>
  )
}
