import { type CSSProperties, Fragment } from 'react'
import { Link } from 'wouter'
import { domainOf } from '../components/BrowserFrame'
import { RealView } from '../components/RealView'
import { ScrollTour } from '../components/ScrollTour'
import { TechChips } from '../components/TechChips'
import { findProject, PROJECTS } from '../content/projects'
import { usePageMeta } from '../usePageMeta'
import NotFound from './NotFound'

const pad = (n: number) => String(n).padStart(2, '0')

/** The project name, one letter at a time, words kept whole so lines break between them. */
function CaseTitle({ title }: { title: string }) {
  const last = Math.max(1, [...title].length - 1)
  // Index of each word's first letter in the whole title (the space counts as one).
  let start = 0
  const words = title.split(' ').map((word) => {
    const w = { word, start }
    start += [...word].length + 1
    return w
  })
  return (
    <h1 className="case-title reveal" aria-label={title} data-text={title}>
      {words.map(({ word, start }, w) => (
        <Fragment key={w}>
          {w > 0 && ' '}
          <span className="case-word" aria-hidden>
            {[...word].map((ch, k) => (
              <span key={k} className="case-ch" style={{ '--i': start + k, '--t': (start + k) / last } as CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h1>
  )
}

export default function ProjectDetail({ slug }: { slug: string }) {
  const project = findProject(slug)
  usePageMeta(project?.title, project?.blurb)
  if (!project) return <NotFound />

  const i = PROJECTS.indexOf(project)
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  const accent = { '--a1': project.accent[0], '--a2': project.accent[1] } as CSSProperties

  return (
    <div className="case-page" style={accent}>
      <header className="case-hero">
        <div className="page-header-stars" aria-hidden />
        <div className="case-hero-glow" aria-hidden />
        <span className="case-hero-index" aria-hidden>
          {pad(i + 1)}
        </span>

        <div className="case-hero-inner">
          <p className="case-kicker reveal">
            <span>
              Project {pad(i + 1)} / {pad(PROJECTS.length)}
            </span>
            <span className="case-kicker-dot" aria-hidden />
            <span>{project.tag}</span>
          </p>
          <CaseTitle title={project.title} />
          <p className="case-blurb reveal">{project.blurb}</p>
          <div className="hero-actions header-actions case-actions reveal">
            {project.live && (
              <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
                Visit {domainOf(project.live)} ↗
              </a>
            )}
            {/* A live site speaks for itself; code links only for projects not public yet. */}
            {project.github && !project.live && (
              <a className="btn btn-ghost" href={project.github} target="_blank" rel="noopener noreferrer">
                View code ↗
              </a>
            )}
          </div>
        </div>

        <a className="case-scroll" href={project.preview ? '#tour' : '#live-view'}>
          <span>{project.preview ? 'Take the tour' : 'See it live'}</span>
          <span className="case-scroll-line" aria-hidden />
        </a>
      </header>

      <ScrollTour key={project.slug} project={project} />

      <div id="live-view" className="section realview-section">
        <RealView project={project} />
      </div>

      <article className="section case">
        <div className="case-head reveal">
          <p className="eyebrow">What I built</p>
          <h2>
            {project.highlights.length} things that make {project.title} work
          </h2>
        </div>
        <ol className="case-points">
          {project.highlights.map((h, n) => (
            <li key={h} className="card case-point reveal" style={{ '--d': `${n * 90}ms` } as CSSProperties}>
              <span className="case-num" aria-hidden>
                {pad(n + 1)}
              </span>
              <p>{h}</p>
            </li>
          ))}
        </ol>

        <div className="case-stack reveal">
          <h2>Built with</h2>
          <TechChips stack={project.stack} />
        </div>

        <nav className="case-nav reveal" aria-label="More projects">
          <Link href="/work" className="text-link">
            ← All work
          </Link>
          <Link href={`/work/${next.slug}`} className="case-next">
            <span>Next project</span>
            <strong>{next.title} →</strong>
          </Link>
        </nav>
      </article>
    </div>
  )
}
