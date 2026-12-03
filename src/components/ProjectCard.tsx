import { Link } from 'wouter'
import type { Project } from '../content/projects'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="card card-link reveal">
      <div className="card-thumb" aria-hidden />
      <p className="card-tag">{project.tag}</p>
      <h3>{project.title}</h3>
      <p>{project.blurb}</p>
    </Link>
  )
}
