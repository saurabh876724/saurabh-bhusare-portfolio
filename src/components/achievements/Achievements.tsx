import { Award, BadgeCheck, BookOpenCheck } from 'lucide-react'
import { achievements, certifications } from '../../data/portfolio'
import { GlassCard } from '../ui/GlassCard'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements & Continuous Learning"
      title="Recognition and ongoing study"
      description="Hackathon results and completed courses - no inflated claims."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <GlassCard className="h-full p-6">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              <Award className="size-4 text-accent" aria-hidden="true" />
              Achievements
            </h3>
            <ul className="mt-4 space-y-3">
              {achievements.map((achievement, i) => (
                <li key={achievement.id} className="flex gap-3">
                  <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{achievement.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{achievement.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard className="h-full p-6">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              <BookOpenCheck className="size-4 text-accent" aria-hidden="true" />
              Courses & Certifications
            </h3>
            <ul className="mt-4 divide-y divide-border-subtle">
              {certifications.map((cert) => (
                <li key={cert.id} className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-sm text-foreground">{cert.name}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-faint">{cert.issuer}</p>
                  </div>
                  <span className="flex shrink-0 items-center gap-2">
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[10px] uppercase tracking-wider text-accent hover:text-accent-bright"
                      >
                        Verify
                      </a>
                    ) : null}
                    <span
                      className={
                        cert.kind === 'certification'
                          ? 'inline-flex items-center gap-1 rounded border border-accent/30 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent'
                          : 'inline-flex items-center gap-1 rounded border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-faint'
                      }
                    >
                      <BadgeCheck className="size-3" aria-hidden="true" />
                      {cert.kind === 'certification' ? 'Cert' : 'Course'}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-border-subtle pt-3 text-[11px] leading-relaxed text-faint">
              "Course" marks a completed Udemy course - not an official AWS certification.
            </p>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  )
}
