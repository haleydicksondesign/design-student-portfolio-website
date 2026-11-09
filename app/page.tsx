import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ProjectGrid } from '@/components/project-grid'
import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'
import { projects } from '@/lib/projects'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ProjectGrid projects={projects} />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
