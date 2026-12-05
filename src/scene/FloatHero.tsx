import { lazy, type ReactNode, Suspense, useState } from 'react'
import { SplitTitle } from '../components/SplitTitle'
import type { FloatItem } from './FloatScene'
import { reducedMotionNow, use3D } from './use3D'

const FloatScene = lazy(() => import('./FloatScene'))

/**
 * Full-screen page header: one 3D model per item floats around the title. Hover a
 * model for its name, click it to open that item below.
 */
export function FloatHero({
  title,
  accent,
  sub,
  items,
  onPick,
}: {
  title: string
  /** Last word, in the gradient italic. */
  accent: string
  sub?: ReactNode
  items: FloatItem[]
  onPick: (id: string) => void
}) {
  const webgl = use3D()
  const [reducedMotion] = useState(reducedMotionNow)

  return (
    <header className="work-hero svc-hero">
      <div className="page-header-stars" aria-hidden />
      <div className="work-hero-aurora" aria-hidden />
      {webgl && (
        <Suspense fallback={null}>
          <FloatScene items={items} onPick={onPick} reducedMotion={reducedMotion} />
        </Suspense>
      )}
      <div className="work-hero-veil" aria-hidden />

      <div className="work-hero-inner">
        <SplitTitle
          title={title}
          className="work-title"
          sheen={false}
          label={`${title} ${accent}`}
          after={
            <>
              {' '}
              <span className="work-title-accent" aria-hidden>
                {accent}
              </span>
            </>
          }
        />
        {sub && <p className="svc-hero-sub reveal">{sub}</p>}
      </div>
    </header>
  )
}
