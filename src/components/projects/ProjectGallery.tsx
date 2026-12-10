import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { GalleryImage } from '../../data/portfolio'
import { cn } from '../../lib/cn'

interface ProjectGalleryProps {
  images: GalleryImage[]
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = images[index]

  if (images.length === 0) return null

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % images.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + images.length) % images.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = images.length - 1
    else return
    event.preventDefault()
    setIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-label={current.label}
        className="overflow-hidden rounded-lg border border-border-subtle bg-background/60"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current.src}
            src={current.src}
            alt={`${current.label} - project screenshot`}
            width={1440}
            height={900}
            loading="lazy"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-auto w-full object-contain"
          />
        </AnimatePresence>
      </div>
      <p className="mt-2 text-xs text-faint" aria-live="polite">
        {current.label} · {index + 1} of {images.length}
      </p>

      {images.length > 1 && (
        <div role="tablist" aria-label="Project screenshots" className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((image, i) => (
            <button
              key={image.src}
              ref={(node) => {
                tabRefs.current[i] = node
              }}
              role="tab"
              aria-selected={i === index}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === index ? 0 : -1}
              title={image.label}
              onClick={() => setIndex(i)}
              onKeyDown={onKeyDown}
              className={cn(
                'relative shrink-0 overflow-hidden rounded-md border transition-colors duration-fast',
                i === index
                  ? 'border-accent'
                  : 'border-border-subtle opacity-60 hover:opacity-100',
              )}
            >
              <img src={image.src} alt="" width={1440} height={900} loading="lazy" className="h-12 w-20 object-cover object-top" />
              <span className="sr-only">{image.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
