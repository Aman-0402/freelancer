import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { Link } from 'wouter'
import type { Project } from '../content/projects'
import { posterOf } from '../workFilters'
import { BrowserFrame } from './BrowserFrame'
import { TechPills } from './TechChips'

/**
 * Card thumbnail in a browser frame. With a real capture of the live site, the card
 * shows a small poster of the top of the page; on a hover-capable screen the full-page
 * capture loads the first time the card is hovered or focused, then scrolls top to
 * bottom while hovered. Without a capture, an accent-colored placeholder page.
 */
export function ProjectThumb({ project }: { project: Project }) {
  const style = { '--a1': project.accent[0], '--a2': project.accent[1] } as CSSProperties
  const ref = useRef<HTMLDivElement>(null)
  const [full, setFull] = useState(false)
  const poster = posterOf(project)

  useEffect(() => {
    const card = ref.current?.closest('a')
    if (!card || !project.preview || full) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const load = () => setFull(true)
    card.addEventListener('pointerenter', load)
    card.addEventListener('focus', load)
    return () => {
      card.removeEventListener('pointerenter', load)
      card.removeEventListener('focus', load)
    }
  }, [project.preview, full])

  return (
    <div ref={ref} className="thumb-wrap">
      <BrowserFrame url={project.live} className="card-thumb project-thumb">
        {project.preview ? (
          <>
            <img className="shot-poster" src={poster ?? project.preview.desktop} alt="" width={960} height={600} loading="lazy" decoding="async" />
            {full && <img className="shot-scroll" src={project.preview.desktop} alt="" decoding="async" />}
          </>
        ) : (
          <div className="project-mock" style={style}>
            <span className="project-mock-title">{project.title}</span>
            <span className="project-mock-lines" />
          </div>
        )}
      </BrowserFrame>
    </div>
  )
}

export function ProjectCard({ project, tilt = false }: { project: Project; tilt?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className={`card card-link reveal${tilt ? ' tilt' : ''}`}>
      <ProjectThumb project={project} />
      <p className="card-tag">
        {project.tag}
        {project.live && <span className="card-live">Live</span>}
      </p>
      <h3>{project.title}</h3>
      <p>{project.blurb}</p>
      <TechPills stack={project.stack} />
    </Link>
  )
}
