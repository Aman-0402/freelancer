import { lazy, Suspense, useMemo, useState } from 'react'
import { SplitTitle } from '../components/SplitTitle'
import { type Service, SERVICES } from '../content/services'

const ServiceScene = lazy(() => import('./ServiceScene'))

function hasWebGL(): boolean {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

const reducedMotionNow = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Full-screen header for the services page: one 3D model per service floats around the
 * title. Hover a model for its name, click it to open that service below.
 */
export function ServicesHero({ onPick }: { onPick: (id: Service['id']) => void }) {
  const [webgl] = useState(hasWebGL)
  const [reducedMotion] = useState(reducedMotionNow)
  const items = useMemo(() => SERVICES.map(({ id, short, accent }) => ({ id, short, accent })), [])

  return (
    <header className="work-hero svc-hero">
      <div className="page-header-stars" aria-hidden />
      <div className="work-hero-aurora" aria-hidden />
      {webgl && (
        <Suspense fallback={null}>
          <ServiceScene items={items} onPick={onPick} reducedMotion={reducedMotion} />
        </Suspense>
      )}
      <div className="work-hero-veil" aria-hidden />

      <div className="work-hero-inner">
        <SplitTitle
          title="How I can"
          className="work-title"
          sheen={false}
          label="How I can help"
          after={
            <>
              {' '}
              <span className="work-title-accent" aria-hidden>
                help
              </span>
            </>
          }
        />
        <p className="svc-hero-sub reveal">Build your product, level up your team, or both.</p>
      </div>
    </header>
  )
}
