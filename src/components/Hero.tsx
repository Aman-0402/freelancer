import { lazy, Suspense, useEffect, useState } from 'react'
import { useTheme } from '../theme'
import { HeroTyping } from './HeroTyping'

const GardenCanvas = lazy(() => import('../garden/GardenCanvas'))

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

  return (
    // The first screen is the garden plus one typed line in the sky; nav and content appear on scroll.
    <section id="top" className="hero" ref={setEl} aria-label="Interactive 3D garden">
      <div className="hero-fallback" aria-hidden />
      {webgl && el && (
        <div className={`hero-scene${ready ? ' is-ready' : ''}`}>
          <Suspense fallback={null}>
            <GardenCanvas eventSource={el} reducedMotion={reducedMotion} theme={theme} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
      <HeroTyping reducedMotion={reducedMotion} />
    </section>
  )
}
