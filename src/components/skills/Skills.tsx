import { Braces, Code2, Database, Server, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillGroups } from '../../data/portfolio'
import { GlassCard } from '../ui/GlassCard'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const groupIcons: Record<string, LucideIcon> = {
  core: Code2,
  'ai-ml': Braces,
  genai: Sparkles,
  backend: Server,
  'data-tools': Database,
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technical toolbox"
      description="Technologies used across shipped, tested projects - no proficiency scores, just what the work actually uses."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = groupIcons[group.id] ?? Code2
          return (
            <Reveal key={group.id} delay={0.04 * i}>
              <GlassCard className="h-full p-6">
                <div className="flex items-center gap-2.5">
                  <Icon className="size-4 text-accent" aria-hidden="true" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{group.label}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border-subtle bg-background/60 px-2.5 py-1 font-mono text-xs text-foreground/90 transition-colors hover:border-accent/40 hover:text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
