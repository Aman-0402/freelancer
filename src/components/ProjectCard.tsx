import type { CSSProperties } from 'react'
import { Link } from 'wouter'
import type { Project } from '../content/projects'
import { BrowserFrame } from './BrowserFrame'

/**
 * Card thumbnail in a browser frame. With a real capture of the live site, the page
 * scrolls top to bottom while the card is hovered. Without one, an accent-colored
 * placeholder page with the project name.
 */
export function ProjectThumb({ project }: { project: Project }) {
  const style = { '--a1': project.accent[0], '--a2': project.accent[1] } as CSSProperties
  return (
    <BrowserFrame url={project.live} className="card-thumb project-thumb">
      {project.preview ? (
        <img className="shot-scroll" src={project.preview.desktop} alt="" loading="lazy" decoding="async" />
      ) : (
        <div className="project-mock" style={style}>
          <span className="project-mock-title">{project.title}</span>
          <span className="project-mock-lines" />
        </div>
      )}
    </BrowserFrame>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="card card-link reveal">
      <ProjectThumb project={project} />
      <p className="card-tag">
        {project.tag}
        {project.live && <span className="card-live">Live</span>}
      </p>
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
