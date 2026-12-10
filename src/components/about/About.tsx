import { Brain, GraduationCap, MapPin, ScanEye, Server, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { about, focusAreas, personal } from '../../data/portfolio'
import { GlassCard } from '../ui/GlassCard'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const focusIcons: LucideIcon[] = [Brain, ScanEye, Sparkles, Server]

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Engineering student, systems builder"
      description="Practical intelligent systems - from trained models to APIs, pipelines and interfaces people can actually use."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <GlassCard className="h-full p-7 sm:p-8">
            <div className="space-y-4 text-base leading-relaxed text-muted">
              {about.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-faint">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" />
                {personal.location}
              </span>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="h-full p-7">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              <GraduationCap className="size-4" aria-hidden="true" />
              Education
            </div>
            <p className="mt-4 font-display text-lg font-semibold leading-snug text-foreground">
              {personal.education.degree}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {personal.education.institute}
              <br />
              {personal.education.university}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-border-subtle pt-4 font-mono text-xs">
              <div>
                <dt className="text-faint">Graduating</dt>
                <dd className="mt-0.5 text-foreground">{personal.education.graduationYear}</dd>
              </div>
              <div>
                <dt className="text-faint">CGPA</dt>
                <dd className="mt-0.5 text-foreground">{personal.education.cgpa}</dd>
              </div>
            </dl>
          </GlassCard>
        </Reveal>

        {focusAreas.map((area, i) => {
          const Icon = focusIcons[i]
          return (
            <Reveal key={area.index} delay={0.05 * i}>
              <GlassCard interactive className="group h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-md border border-border-subtle bg-elevated text-accent transition-colors group-hover:border-accent/40">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-faint">{area.index}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-foreground">{area.title}</h3>
                <ul className="mt-3 space-y-1 text-sm text-muted">
                  {area.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span aria-hidden="true" className="size-1 rounded-full bg-accent/70" />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[10px] tracking-wide text-faint">{area.tools}</p>
              </GlassCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
