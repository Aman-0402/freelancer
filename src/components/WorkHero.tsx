import { lazy, Suspense, useMemo, useState } from 'react'
import { PROJECTS } from '../content/projects'
import { posterOf } from '../workFilters'
import { SplitTitle } from './SplitTitle'

const WorkScene = lazy(() => import('../work/WorkScene'))

function hasWebGL(): boolean {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

const reducedMotionNow = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Full-screen header for the work page: real project screens float past in 3D (hover
 * one for its name, click to open it), with the title, stats and a way into the grid.
 */
export function WorkHero() {
  const [webgl] = useState(hasWebGL)
  const [reducedMotion] = useState(reducedMotionNow)
  const items = useMemo(() => {
    const compact = window.matchMedia('(max-width: 760px)').matches
    const all = PROJECTS.flatMap((p) => {
      const poster = posterOf(p)
      return poster ? [{ slug: p.slug, title: p.title, poster, accent: p.accent[0] }] : []
    })
    return compact ? all.slice(0, 8) : all
  }, [])

  return (
    <header className="work-hero">
      <div className="page-header-stars" aria-hidden />
      <div className="work-hero-aurora" aria-hidden />
      {webgl && (
        <Suspense fallback={null}>
          <WorkScene items={items} reducedMotion={reducedMotion} />
        </Suspense>
      )}
      <div className="work-hero-veil" aria-hidden />

      <div className="work-hero-inner">
        <SplitTitle
          title="Products I’ve"
          className="work-title"
          sheen={false}
          label="Products I’ve built"
          after={
            <>
              {' '}
              <span className="work-title-accent" aria-hidden>
                built
              </span>
            </>
          }
        />
      </div>

      <a className="case-scroll" href="#projects">
        <span>Explore the work</span>
        <span className="case-scroll-line" aria-hidden />
      </a>
    </header>
  )
}
