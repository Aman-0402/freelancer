import { lazy, Suspense, useEffect, useState } from 'react'
import { useTheme } from '../theme'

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
    <section id="top" className="hero" ref={setEl} aria-label="Introduction">
      <div className="hero-fallback" aria-hidden />
      {webgl && el && (
        <div className={`hero-scene${ready ? ' is-ready' : ''}`}>
          <Suspense fallback={null}>
            <GardenCanvas eventSource={el} reducedMotion={reducedMotion} theme={theme} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}

      <div className="hero-content">
        <p className="eyebrow">Freelance · Available for new projects</p>
        <h1>
          Your Name
          <span>Creative Developer</span>
        </h1>
        <p className="lede">I build dreamy, interactive websites with React and three.js — sites people remember.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">
            See my work
          </a>
          <a className="btn btn-ghost" href="#contact">
            Get in touch
          </a>
        </div>
      </div>

      {webgl && (
        <p className="hero-hint">
          <span className="hint-pointer">Move your cursor — the butterflies will follow. Click to scatter them.</span>
          <span className="hint-touch">Tap the garden to scatter the butterflies.</span>
        </p>
      )}
    </section>
  )
}
