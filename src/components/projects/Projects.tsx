import { useState } from 'react'
import { projects, type Project } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [flagship, ...rest] = projects

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Featured work"
      description="End-to-end systems with real evidence behind them - tested backends, measured models and working interfaces."
    >
      <div className="space-y-4">
        <Reveal>
          <ProjectCard project={flagship} featured onOpen={setSelected} />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={0.04 * i} className="h-full">
              <ProjectCard project={project} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
