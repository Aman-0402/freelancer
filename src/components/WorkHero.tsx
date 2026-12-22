import { lazy, Suspense, useMemo, useState } from 'react'
import { PROJECTS } from '../content/projects'
import { posterOf } from '../workFilters'
import { SplitTitle } from './SplitTitle'
import { reducedMotionNow, use3D } from '../scene/use3D'
import { pickScreens } from '../work/layout'

const WorkScene = lazy(() => import('../work/WorkScene'))

/**
 * Full-screen header for the work page: real project screens float past in 3D (hover
 * one for its name, click to open it), with the title, stats and a way into the grid.
 */
export function WorkHero() {
  const webgl = use3D()
  const [reducedMotion] = useState(reducedMotionNow)
  const items = useMemo(() => {
    const compact = window.matchMedia('(max-width: 760px)').matches
    const all = PROJECTS.flatMap((p) => {
      const poster = posterOf(p)
      return poster ? [{ slug: p.slug, title: p.title, poster, accent: p.accent[0] }] : []
    })
    // Only a few at a time: all of them at once is a mess. The grid below has the rest.
    return pickScreens(all, compact ? 5 : 9)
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

    </header>
  )
}
