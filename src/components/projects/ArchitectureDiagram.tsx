import { ArrowDown } from 'lucide-react'
import type { ArchitectureLayer } from '../../data/portfolio'

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[]
  note: string
}

export function ArchitectureDiagram({ layers, note }: ArchitectureDiagramProps) {
  return (
    <figure>
      <figcaption className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
        Architecture · simplified
      </figcaption>
      <div className="rounded-lg border border-border-subtle bg-background/50 p-3 sm:p-4">
        {layers.map((layer, i) => (
          <div key={layer.label}>
            <div className="rounded-md border border-border-subtle bg-surface px-3 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{layer.label}</p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {layer.nodes.map((node) => (
                  <li
                    key={node}
                    className="rounded border border-border-subtle bg-background/60 px-2 py-0.5 text-[11px] text-muted"
                  >
                    {node}
                  </li>
                ))}
              </ul>
            </div>
            {i < layers.length - 1 && (
              <div className="flex justify-center py-1" aria-hidden="true">
                <ArrowDown className="size-3 text-faint" />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-faint">{note}</p>
    </figure>
  )
}
