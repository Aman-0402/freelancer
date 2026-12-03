import { Link } from 'wouter'
import { PageHeader } from '../components/PageHeader'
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
      <PageHeader eyebrow={`${project.tag} · ${project.year}`} title={project.title}>
        <p>{project.blurb}</p>
      </PageHeader>

      <article className="section section-narrow case">
        <div className="card-thumb case-hero reveal" aria-hidden />
        <dl className="case-meta reveal">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.join(' · ')}</dd>
          </div>
        </dl>
        <h2 className="reveal">The problem</h2>
        <p className="reveal">{project.problem}</p>
        <h2 className="reveal">What I built</h2>
        <p className="reveal">{project.solution}</p>
        <h2 className="reveal">The result</h2>
        <p className="reveal">{project.result}</p>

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
