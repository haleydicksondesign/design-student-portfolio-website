import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ProjectCover } from '@/components/project-cover'
import { getProject, projects } from '@/lib/projects'

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return { title: project.title, description: project.summary }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const index = projects.findIndex((p) => p.slug === slug)
  const next = projects[(index + 1) % projects.length]

  const details = [
    { label: 'Category', value: project.category },
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: `${project.duration}, ${project.year}` },
    project.tools.length > 0
      ? { label: 'Tools', value: project.tools.join(', ') }
      : { label: 'Status', value: 'In progress' },
  ]

  return (
    <>
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-6xl px-6 pb-20 pt-12 md:pt-16">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>

          <header className="mt-8">
            <h1 className="font-serif text-5xl tracking-tight md:text-7xl">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
          </header>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-4">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                  {detail.label}
                </dt>
                <dd className="mt-2 text-sm">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <div className="relative mx-auto mt-10 aspect-video max-w-4xl overflow-hidden rounded-md border border-border bg-muted">
            <ProjectCover
              project={project}
              priority
              sizes="(min-width: 896px) 896px, 100vw"
              className="object-contain"
            />
          </div>

          <div className="mx-auto mt-16 max-w-2xl space-y-12">
            {project.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-3xl tracking-tight">{section.heading}</h2>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  {section.body}
                </p>
              </section>
            ))}
            {project.outcome && (
              <p className="border-l-2 border-foreground pl-5 font-serif text-2xl leading-snug">
                {project.outcome}
              </p>
            )}
          </div>

          {project.gallery && (
            <section className="mx-auto mt-20 max-w-5xl">
              <h2 className="font-serif text-3xl tracking-tight">Drawings &amp; renderings</h2>
              <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2">
                {project.gallery.map((image) => (
                  <figure key={image.src} className="flex flex-col gap-3">
                    <a
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative block aspect-[4/3] overflow-hidden rounded-md border border-border bg-muted"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 490px, (min-width: 640px) 50vw, 100vw"
                        className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="sr-only">Open full-size image</span>
                    </a>
                    <figcaption className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      {image.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {(project.materials || project.boardPdf) && (
            <div className="mx-auto mt-20 flex max-w-2xl flex-col gap-10">
              {project.materials && (
                <section>
                  <h2 className="font-serif text-3xl tracking-tight">Material selections</h2>
                  <div className="mt-6 grid gap-8 sm:grid-cols-2">
                    {project.materials.map((group) => (
                      <div key={group.room}>
                        <h3 className="text-xs uppercase tracking-widest text-brand">{group.room}</h3>
                        <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}
              {project.boardPdf && (
                <a
                  href={project.boardPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start border-b border-foreground pb-1 text-sm transition-colors hover:border-brand hover:text-brand"
                >
                  View full presentation board (PDF)
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </article>

        {next && next.slug !== project.slug && (
          <Link
            href={`/projects/${next.slug}`}
            className="group block border-t border-border transition-colors hover:bg-card"
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-12">
              <div>
                <p className="text-sm text-muted-foreground">Next project</p>
                <p className="mt-1 font-serif text-3xl tracking-tight md:text-4xl">{next.title}</p>
              </div>
              <ArrowRight
                className="size-6 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </Link>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
