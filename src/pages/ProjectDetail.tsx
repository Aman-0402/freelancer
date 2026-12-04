import { Link } from 'wouter'
import { PageHeader } from '../components/PageHeader'
import { RealView } from '../components/RealView'
import { findProject, PROJECTS } from '../content/projects'
import { usePageMeta } from '../usePageMeta'
import NotFound from './NotFound'

export default function ProjectDetail({ slug }: { slug: string }) {
  const project = findProject(slug)
  usePageMeta(project?.title, project?.blurb)
  if (!project) return <NotFound />

  const i = PROJECTS.indexOf(project)
  const next = PROJECTS[(i + 1) % PROJECTS.length]

  return (
    <>
      <PageHeader eyebrow={project.tag} title={project.title}>
        <p>{project.blurb}</p>
        <div className="hero-actions header-actions">
          {project.live && (
            <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
              Visit live site ↗
            </a>
          )}
          {project.github && (
            <a className="btn btn-ghost" href={project.github} target="_blank" rel="noopener noreferrer">
              View code ↗
            </a>
          )}
        </div>
      </PageHeader>

      <div className="section realview-section">
        <RealView project={project} />
      </div>

      <article className="section section-narrow case">
        <h2 className="reveal">What I built</h2>
        <ul className="ticks ticks-lg reveal">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <h2 className="reveal">Stack</h2>
        <ul className="chips chips-lg reveal">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <nav className="case-nav reveal" aria-label="More projects">
          <Link href="/work" className="text-link">
            ← All work
          </Link>
          <Link href={`/work/${next.slug}`} className="text-link">
            Next: {next.title} →
          </Link>
        </nav>
      </article>
    </>
  )
}
