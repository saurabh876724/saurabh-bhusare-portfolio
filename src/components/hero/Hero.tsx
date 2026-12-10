import { Download, MapPin } from 'lucide-react'
import { hero, personal, socials } from '../../data/portfolio'
import { MagneticButton } from '../ui/MagneticButton'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Reveal } from '../ui/Reveal'
import { TelemetryCard } from './TelemetryCard'

const github = socials.find((link) => link.id === 'github')!
const linkedin = socials.find((link) => link.id === 'linkedin')!
const resume = socials.find((link) => link.id === 'resume')!

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dot-grid opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="absolute left-1/2 top-[-12rem] h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(91,140,255,0.12),rgba(157,140,255,0.06)_45%,transparent_70%)]" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/60 px-3 py-1 font-mono text-[11px] text-muted">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              {hero.availability}
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 id="hero-heading" className="mt-6 font-display text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {personal.name}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-4 font-mono text-sm text-accent sm:text-base">{personal.role}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hero.intro}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-4 flex items-center gap-1.5 text-sm text-faint">
              <MapPin className="size-3.5" aria-hidden="true" />
              {personal.location}
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton as="a" href="#projects" variant="primary">
                Explore Projects
              </MagneticButton>
              <MagneticButton as="a" href={resume.href} download variant="secondary">
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex items-center gap-5 text-sm">
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
              >
                <GitHubIcon className="size-4 transition-colors group-hover:text-accent" />
                GitHub
              </a>
              <span aria-hidden="true" className="h-4 w-px bg-border-subtle" />
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
              >
                <LinkedInIcon className="size-4 transition-colors group-hover:text-accent" />
                LinkedIn
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="w-full max-w-md justify-self-center lg:max-w-none lg:justify-self-end">
          <TelemetryCard />
        </Reveal>
      </div>
    </section>
  )
}
