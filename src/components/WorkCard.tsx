import type { CSSProperties } from 'react'
import { Link } from 'wouter'
import type { Project } from '../content/projects'
import { domainOf } from './BrowserFrame'
import { ProjectThumb } from './ProjectCard'
import { TechPills } from './TechChips'

/**
 * Large project card for the work page: the real site in a browser frame (it scrolls
 * while hovered), a glowing border in the project's colours, a 3D tilt and the
 * project's index. `featured` lays it out wide, image beside text.
 */
export function WorkCard({ project, index, featured = false }: { project: Project; index: number; featured?: boolean }) {
  const style = { '--a1': project.accent[0], '--a2': project.accent[1] } as CSSProperties
  return (
    <Link href={`/work/${project.slug}`} className={`card wcard tilt${featured ? ' wcard-featured' : ''}`} style={style}>
      <span className="wcard-glow" aria-hidden />
      <div className="wcard-media">
        <ProjectThumb project={project} />
      </div>
      <div className="wcard-body">
        <div className="wcard-top">
          <span className="wcard-num" aria-hidden>
            {String(index + 1).padStart(2, '0')}
          </span>
          {project.live ? (
            <span className="wcard-status is-live">
              <i aria-hidden /> Live · {domainOf(project.live)}
            </span>
          ) : (
            <span className="wcard-status">In development</span>
          )}
        </div>
        <p className="wcard-tag">{project.tag}</p>
        <h3>{project.title}</h3>
        <p className="wcard-blurb">{project.blurb}</p>
        <TechPills stack={project.stack} max={featured ? 7 : 5} />
        <span className="wcard-cta">
          View case study <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  )
}
