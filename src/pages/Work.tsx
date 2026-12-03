import { PageHeader } from '../components/PageHeader'
import { ProjectCard } from '../components/ProjectCard'
import { PROJECTS } from '../content/projects'
import { usePageMeta } from '../usePageMeta'

export default function Work() {
  usePageMeta('Work', 'Selected projects: interactive 3D websites, web apps and landing pages.')
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Selected work">
        <p>Interactive 3D sites, web apps and landing pages I’ve designed and built.</p>
      </PageHeader>
      <section className="section">
        <div className="cards">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </>
  )
}
