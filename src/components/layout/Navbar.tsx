import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navigation, personal, socials } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/cn'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'

const sectionIds = navigation.map((item) => item.id)
const resume = socials.find((link) => link.id === 'resume')!
const github = socials.find((link) => link.id === 'github')!
const linkedin = socials.find((link) => link.id === 'linkedin')!

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })

  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    triggerRef.current?.focus()
  }, [])

  // While the drawer is open: lock scrolling, close on Escape, trap focus in the panel.
  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen, closeMenu])

  useEffect(() => {
    if (menuOpen) panelRef.current?.querySelector<HTMLElement>('a[href]')?.focus()
  }, [menuOpen])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-accent px-4 py-2 font-medium text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-base ease-out-soft',
          scrolled || menuOpen
            ? 'border-b border-border-subtle bg-background/75 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              scrollToTop()
            }}
            className="rounded-sm font-display text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent-bright"
          >
            {personal.name}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-fast',
                      isActive ? 'text-foreground' : 'text-muted hover:text-foreground',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-border-subtle bg-elevated/80"
                        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={resume.href}
              download
              className="hidden items-center gap-1.5 rounded-md border border-border-strong bg-surface/60 px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-accent/50 hover:bg-elevated md:inline-flex"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Resume
            </a>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex size-9 items-center justify-center rounded-md border border-border-subtle text-muted transition-colors hover:text-foreground md:hidden"
            >
              {menuOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-accent to-violet"
          style={{ scaleX: progress }}
        />

        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                key="backdrop"
                className="fixed inset-0 top-16 z-40 bg-background/60 md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeMenu}
                aria-hidden="true"
              />
              <motion.div
                id="mobile-menu"
                ref={panelRef}
                key="panel"
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
                className="fixed inset-x-0 top-16 z-50 border-b border-border-subtle bg-surface px-6 pb-6 pt-4 shadow-card md:hidden"
                initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <ul className="flex flex-col">
                  {navigation.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={closeMenu}
                        className="flex items-center justify-between rounded-md px-2 py-3 text-base text-foreground transition-colors hover:bg-elevated"
                      >
                        {item.label}
                        <span className="font-mono text-[10px] uppercase tracking-widest text-faint">soon</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center gap-3 border-t border-border-subtle pt-4">
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="rounded-md p-2 text-muted transition-colors hover:bg-elevated hover:text-foreground"
                  >
                    <GitHubIcon className="size-4" />
                  </a>
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="rounded-md p-2 text-muted transition-colors hover:bg-elevated hover:text-foreground"
                  >
                    <LinkedInIcon className="size-4" />
                  </a>
                  <a
                    href={resume.href}
                    download
                    onClick={closeMenu}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent-bright"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    Resume
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
