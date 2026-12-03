import Image from 'next/image'
import type { Project } from '@/lib/projects'

export function ProjectCover({
  project,
  sizes,
  priority,
  className,
}: {
  project: Project
  sizes: string
  priority?: boolean
  className?: string
}) {
  if (!project.cover) {
    return (
      <div className="flex size-full flex-col items-center justify-center gap-3 border border-dashed border-border p-6 text-center">
        <span className="rounded-full border border-brand px-3 py-1 text-xs uppercase tracking-widest text-brand">
          In progress
        </span>
        <p className="max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
          Drawings and renderings coming soon
        </p>
      </div>
    )
  }

  return (
    <Image
      src={project.cover}
      alt={project.coverAlt ?? ''}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
    />
  )
}
