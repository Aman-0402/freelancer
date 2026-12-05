import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { blockProgress, litSteps } from './timeline'

export interface Step {
  title: string
  text: string
  icon: string
}

/** Steps on a line that fills in as you scroll; each step lights up as the line reaches it. */
export function ProcessTimeline({
  steps,
  eyebrow = 'Process',
  heading = 'How a project runs',
}: {
  steps: Step[]
  eyebrow?: string
  heading?: string
}) {
  const list = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const el = list.current
      if (!el) return
      const r = el.getBoundingClientRect()
      setProgress(blockProgress(r.top, r.height, window.innerHeight))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const lit = litSteps(progress, steps.length)

  return (
    <section className="section svc-process">
      <p className="eyebrow reveal">{eyebrow}</p>
      <h2 className="reveal">{heading}</h2>
      <ol ref={list} className="ptl" style={{ '--fill': progress } as CSSProperties}>
        {steps.map((s, i) => (
          <li key={s.title} className={`ptl-step${i < lit ? ' is-lit' : ''}`}>
            <span className="ptl-dot" aria-hidden>
              {s.icon}
            </span>
            <div className="card ptl-card">
              <span className="ptl-num">Step {String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
