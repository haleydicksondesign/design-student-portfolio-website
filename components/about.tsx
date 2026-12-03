import Image from 'next/image'
import { profile } from '@/lib/profile'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
            <Image
              src="/haley-dickson.jpg"
              alt={`Portrait of ${profile.name} smiling outdoors in a striped sweater`}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="text-sm text-muted-foreground">About</p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight md:text-5xl">
            Hi, {"I'm"} {profile.name.split(' ')[0]}.
          </h2>
          <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-widest text-brand">Education</dt>
              <dd className="mt-2 text-sm">
                {profile.school}
                <span className="block text-muted-foreground">{profile.graduation}</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-brand">Location</dt>
              <dd className="mt-2 text-sm">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-brand">Skills</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <span key={skill} className="rounded-full bg-secondary px-3 py-1 text-xs">
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-brand">Tools</dt>
              <dd className="mt-2 text-sm leading-relaxed">{profile.tools.join(', ')}</dd>
            </div>
          </dl>

          <div className="mt-10">
            <h3 className="text-xs uppercase tracking-widest text-brand">Experience</h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {profile.experience.map((item) => (
                <li
                  key={`${item.title}-${item.period}`}
                  className="flex flex-col gap-1 py-4 text-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <span>
                    {item.title}
                    <span className="text-muted-foreground"> — {item.org}</span>
                  </span>
                  <span className="text-muted-foreground">{item.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
