import { ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react'
import type { Project } from '../../data/portfolio'
import { cn } from '../../lib/cn'
import { GitHubIcon } from '../ui/BrandIcons'
import { GlassCard } from '../ui/GlassCard'

interface ProjectCardProps {
  project: Project
  featured?: boolean
  onOpen: (project: Project) => void
}

const MAX_TECH = 5

export function ProjectCard({ project, featured = false, onOpen }: ProjectCardProps) {
  const visibleTech = project.stack.slice(0, MAX_TECH)
  const extraTech = project.stack.length - visibleTech.length
  const chips = project.metrics.slice(0, 3)

  return (
    <GlassCard className={cn('group flex h-full flex-col overflow-hidden', featured && 'lg:grid lg:grid-cols-[1.1fr_1fr]')}>
      {project.coverImage && (
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="relative block overflow-hidden border-b border-border-subtle bg-background/60 text-left focus-visible:outline-2 focus-visible:outline-accent lg:border-b-0"
          aria-label={`Open ${project.title} details`}
        >
          <img
            src={project.coverImage}
            alt={`${project.title} screenshot`}
            width={featured ? 1440 : 1920}
            height={featured ? 900 : 1020}
            loading="lazy"
            className={cn(
              'w-full object-cover object-top transition-transform duration-slow ease-out-soft group-hover:scale-[1.015]',
              featured ? 'h-56 lg:h-full lg:min-h-[22rem]' : 'h-44',
            )}
          />
        </button>
      )}

      {!project.coverImage && <ArchitectureBanner layers={project.architecture.map((layer) => layer.label)} />}

      <div className={cn('flex flex-1 flex-col p-6', featured && 'lg:p-8')}>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">{project.role}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent/60" />
        </div>

        <h3 className={cn('mt-2 font-display font-semibold text-foreground', featured ? 'text-2xl' : 'text-lg')}>
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.shortDescription}</p>

        {chips.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {chips.map((metric) => (
              <li
                key={metric.label}
                className="inline-flex items-baseline gap-1 rounded border border-accent/25 bg-accent/5 px-2 py-0.5 font-mono text-[11px]"
              >
                <span className="text-foreground">{metric.value}</span>
                <span className="text-faint">{metric.label}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <li key={tech} className="rounded border border-border-subtle px-2 py-0.5 font-mono text-[11px] text-muted">
              {tech}
            </li>
          ))}
          {extraTech > 0 && (
            <li className="rounded border border-border-subtle px-2 py-0.5 font-mono text-[11px] text-faint">+{extraTech}</li>
          )}
        </ul>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-background transition-colors hover:bg-accent-bright"
          >
            <Maximize2 className="size-3" aria-hidden="true" />
            Explore Details
          </button>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} repository on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-md border border-border-strong px-3 py-1.5 text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent-bright"
            >
              <GitHubIcon className="size-3.5" />
              GitHub
              <ArrowUpRight className="size-3 text-faint" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </GlassCard>
  )
}

// Compact visual header for projects without screenshots, so text-only cards
// match the height of screenshot cards in the grid.
function ArchitectureBanner({ layers }: { layers: string[] }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 items-center overflow-hidden border-b border-border-subtle bg-[radial-gradient(ellipse_at_30%_20%,rgba(91,140,255,0.10),transparent_60%)] px-6"
    >
      <div className="absolute inset-0 bg-dot-grid opacity-40" />
      <div className="relative flex flex-wrap items-center gap-x-1.5 gap-y-2">
        {layers.map((label, i) => (
          <span key={label} className="flex items-center gap-1.5">
            <span className="rounded border border-border-subtle bg-surface/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              {label}
            </span>
            {i < layers.length - 1 && <ChevronRight className="size-3 text-faint" />}
          </span>
        ))}
      </div>
    </div>
  )
}
