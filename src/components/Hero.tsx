import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'wouter'
import { asset } from '../asset'
import { HERO_OFFER } from '../content/packages'
import { PROFILE } from '../content/profile'
import { useIntroDone } from '../introDone'
import { useTheme } from '../theme'
import { useEngaged } from '../useEngaged'

const GardenCanvas = lazy(() => import('../garden/GardenCanvas'))

/** Portrait screens get the tall picture; keep in sync with the preloads in vite.config.ts. */
export const GARDEN_TALL_QUERY = '(max-aspect-ratio: 3/4)'

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!canvas.getContext('webgl2')
  } catch {
    return false
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

export function Hero() {
  const [el, setEl] = useState<HTMLElement | null>(null)
  const [webgl] = useState(hasWebGL)
  const [ready, setReady] = useState(false)
  const reducedMotion = useReducedMotion()
  const [theme] = useTheme()
  const introDone = useIntroDone()
  const engaged = useEngaged()

  return (
    // The garden fills the first screen; the caption says whose site it is and that there is more below.
    <section id="top" className="hero" ref={setEl} aria-label="Interactive 3D garden">
      {/* A still of the garden, shown at once while the 3D loads (and for good without WebGL). */}
      <picture className="hero-fallback" aria-hidden>
        <source media={GARDEN_TALL_QUERY} srcSet={asset(`/images/garden/${theme}-tall.webp`)} />
        <img src={asset(`/images/garden/${theme}-wide.webp`)} alt="" decoding="async" {...{ fetchpriority: 'high' }} />
      </picture>
      {webgl && el && introDone && engaged && (
        <div className={`hero-scene${ready ? ' is-ready' : ''}`}>
          <Suspense fallback={null}>
            <GardenCanvas eventSource={el} reducedMotion={reducedMotion} theme={theme} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
      <div className="hero-caption">
        <p className="hero-name">{PROFILE.name}</p>
        <p className="hero-role">{PROFILE.title}</p>
        <Link className="hero-offer" href="/services#packages">
          {HERO_OFFER} →
        </Link>
        <a className="hero-scroll" href="#help">
          Scroll to explore
        </a>
      </div>
    </section>
  )
}
