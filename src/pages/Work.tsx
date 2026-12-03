import { PageHeader } from '../components/PageHeader'
import { ProjectCard } from '../components/ProjectCard'
import { PROJECTS } from '../content/projects'
import { usePageMeta } from '../usePageMeta'

export default function Work() {
  usePageMeta('Work', 'SaaS platforms, marketplaces and real-time systems built by Aman Raj.')
  return (
    <>
      <PageHeader eyebrow="Work" title="Products I’ve built">
        <p>Multi-tenant SaaS, marketplaces and real-time systems — designed, built and tested end to end.</p>
      </PageHeader>
      <section className="section">
        <div className="cards cards-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </>
  )
}
