import type { CSSProperties } from 'react'
import { Link } from 'wouter'
import type { Project } from '../content/projects'

/** Thumbnail art: project name over its accent gradient (until real screenshots are added). */
export function ProjectThumb({ project, className = '' }: { project: Project; className?: string }) {
  const style = { '--a1': project.accent[0], '--a2': project.accent[1] } as CSSProperties
  return (
    <div className={`card-thumb project-thumb ${className}`} style={style} aria-hidden>
      <span>{project.title}</span>
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="card card-link reveal">
      <ProjectThumb project={project} />
      <p className="card-tag">{project.tag}</p>
      <h3>{project.title}</h3>
      <p>{project.blurb}</p>
      <ul className="chips" aria-label="Tech stack">
        {project.stack.slice(0, 4).map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </Link>
  )
}
