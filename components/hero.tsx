import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/profile'

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
      <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
        <span className="size-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
        {profile.availability}
      </p>
      <h1 className="mt-8 max-w-4xl text-balance font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
        Shaping warm, livable interiors{' '}
        <span className="italic text-brand">&amp; the spaces between.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
        {"I'm "}
        {profile.name}, {/^[aeiou]/i.test(profile.role) ? 'an' : 'a'} {profile.role.toLowerCase()} at {profile.school.split(', ')[1]}.{' '}
        {profile.graduation}.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          href="#work"
          className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
        >
          View selected work
          <ArrowDown className="size-4" aria-hidden="true" />
        </Link>
        <a
          href={profile.resumeUrl}
          download="Haley-Dickson-Resume.pdf"
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
        >
          Download résumé
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
