import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/profile'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="text-sm text-muted-foreground">Contact</p>
        <h2 className="mt-2 max-w-3xl text-balance font-serif text-4xl leading-tight tracking-tight md:text-6xl">
          Hiring a design intern or junior designer?{' '}
          <span className="italic text-brand">{"Let's talk."}</span>
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block border-b border-foreground pb-1 font-serif text-2xl transition-opacity hover:opacity-70 md:text-3xl"
        >
          {profile.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {profile.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              Résumé (PDF)
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
