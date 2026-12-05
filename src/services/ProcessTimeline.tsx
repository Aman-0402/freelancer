import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { blockProgress, litSteps } from './timeline'

const STEPS = [
  { title: 'Discover', text: 'We map your users, goals and constraints into a clear scope and timeline.', icon: '◎' },
  { title: 'Design', text: 'Architecture, data model and UI flows agreed before any code is written.', icon: '✎' },
  { title: 'Build', text: 'Weekly previews, tested code and no surprises on deadlines.', icon: '⚙' },
  { title: 'Launch & support', text: 'Deployment, handover docs and support while you grow.', icon: '➚' },
]

/** The four project steps on a line that fills in as you scroll; each step lights up as the line reaches it. */
export function ProcessTimeline() {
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

  const lit = litSteps(progress, STEPS.length)

  return (
    <section className="section svc-process">
      <p className="eyebrow reveal">Process</p>
      <h2 className="reveal">How a project runs</h2>
      <ol ref={list} className="ptl" style={{ '--fill': progress } as CSSProperties}>
        {STEPS.map((s, i) => (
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
