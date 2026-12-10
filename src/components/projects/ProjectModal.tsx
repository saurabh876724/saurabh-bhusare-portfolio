import { ArrowUpRight, ImageOff } from 'lucide-react'
import type { Project } from '../../data/portfolio'
import { GitHubIcon } from '../ui/BrandIcons'
import { Modal } from '../ui/Modal'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { ProjectGallery } from './ProjectGallery'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <Modal open={project !== null} onClose={onClose} title={project?.title ?? ''}>
      {project && (
        <div className="space-y-7">
          <p className="-mt-1 font-mono text-xs text-accent">{project.tagline}</p>

          <Block title="Overview">
            <p className="text-sm leading-relaxed text-muted">{project.shortDescription}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-border-subtle bg-background/50 p-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Problem</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.problem}</p>
              </div>
              <div className="rounded-md border border-border-subtle bg-background/50 p-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Solution</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.solution}</p>
              </div>
            </div>
          </Block>

          <Block title="Screenshots">
            {project.gallery.length > 0 ? (
              <ProjectGallery images={project.gallery} />
            ) : (
              <div className="space-y-4">
                <p className="flex items-center gap-2 rounded-md border border-dashed border-border-subtle px-3 py-2 text-xs text-faint">
                  <ImageOff className="size-3.5" aria-hidden="true" />
                  No genuine screenshots available - showing a labeled architecture diagram instead.
                </p>
                <ArchitectureDiagram layers={project.architecture} note={project.architectureNote} />
              </div>
            )}
          </Block>

          {project.gallery.length > 0 && (
            <Block title="Technical Architecture">
              <ArchitectureDiagram layers={project.architecture} note={project.architectureNote} />
            </Block>
          )}

          <Block title="Technology Stack">
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-md border border-border-subtle bg-background/60 px-2.5 py-1 font-mono text-xs text-foreground/90">
                  {tech}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Key Features">
            <ul className="space-y-1.5">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" />
                  {feature}
                </li>
              ))}
            </ul>
          </Block>

          {project.metrics.length > 0 && (
            <Block title="Verified Metrics">
              <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-md border border-border-subtle bg-background/50 p-3">
                    <dt className="text-[10px] leading-tight text-faint">{metric.label}</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-foreground">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          )}

          <Block title="Links">
            <div className="flex flex-wrap items-center gap-2">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-3.5 py-2 text-sm text-foreground transition-colors hover:border-accent/50"
                >
                  <GitHubIcon className="size-4" />
                  Repository
                  <ArrowUpRight className="size-3.5 text-faint" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs text-faint">No public repository available.</span>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-background transition-colors hover:bg-accent-bright"
                >
                  Live Demo
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="mt-2 text-[11px] text-faint">Runs locally - no public deployment exists, so no live link is shown.</p>
            {project.teamNote && <p className="mt-2 text-[11px] text-muted">{project.teamNote}</p>}
          </Block>
        </div>
      )}
    </Modal>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">{title}</h4>
      {children}
    </section>
  )
}
