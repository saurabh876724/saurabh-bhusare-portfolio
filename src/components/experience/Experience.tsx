import { Briefcase, GraduationCap } from 'lucide-react'
import { experiences, personal } from '../../data/portfolio'
import { GlassCard } from '../ui/GlassCard'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience & Education"
      title="Where I've worked and studied"
      description="Verified internship work and academic grounding."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          {experiences.map((job, i) => (
            <Reveal key={job.id} delay={0.04 * i}>
              <GlassCard className="h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-md border border-border-subtle bg-elevated text-accent">
                      <Briefcase className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-foreground">{job.role}</h3>
                      <p className="text-sm text-muted">{job.company}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-faint">{job.period}</span>
                </div>
                <ul className="mt-4 space-y-1.5">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {job.tech.map((tech) => (
                    <li key={tech} className="rounded border border-border-subtle px-2 py-0.5 font-mono text-[11px] text-muted">
                      {tech}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <GlassCard className="h-full p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-md border border-border-subtle bg-elevated text-accent">
                <GraduationCap className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">{personal.education.degree}</h3>
                <p className="text-sm text-muted">{personal.education.university}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {personal.education.institute} - Department of IICT, Chhatrapati Sambhajinagar, Maharashtra.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-border-subtle pt-4 font-mono text-xs">
              <div>
                <dt className="text-faint">Expected Graduation</dt>
                <dd className="mt-0.5 text-foreground">{personal.education.graduationYear}</dd>
              </div>
              <div>
                <dt className="text-faint">CGPA</dt>
                <dd className="mt-0.5 text-foreground">{personal.education.cgpa}</dd>
              </div>
            </dl>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  )
}
