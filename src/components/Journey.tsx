import { type CSSProperties, useEffect, useRef, useState } from 'react'
import type { Role } from '../content/profile'
import { blockProgress } from '../scene/timeline'

const COLORS: [string, string][] = [
  ['#8b7bff', '#ff8fb0'],
  ['#22d3ee', '#6d5dfc'],
  ['#f59e0b', '#ef4444'],
  ['#a855f7', '#22c55e'],
  ['#ff8fb0', '#ffb86b'],
  ['#38bdf8', '#a78bfa'],
]

/**
 * Career as a ride: the section pins while you scroll and the roles slide past
 * sideways, newest first. Wide screens with motion only; otherwise a plain stack.
 */
export function Journey({ roles }: { roles: Role[] }) {
  const wrap = useRef<HTMLElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)
  const [ride, setRide] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)')
    const sync = () => setRide(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!ride) return
    let raf = 0
    const update = () => {
      raf = 0
      const el = wrap.current
      if (!el) return
      const r = el.getBoundingClientRect()
      // 0 when the section top reaches the top of the view, 1 when its end does.
      setProgress(blockProgress(r.top, r.height - window.innerHeight, window.innerHeight, 0))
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
  }, [ride])

  // How far the track must slide so its last card ends at the right edge.
  const [shift, setShift] = useState(0)
  useEffect(() => {
    if (!ride) return
    const measure = () => {
      const t = track.current
      if (t) setShift(Math.max(0, t.scrollWidth - window.innerWidth + 96))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [ride])

  const style = { '--roles': roles.length, '--p': progress } as CSSProperties

  return (
    <section ref={wrap} className={`journey${ride ? ' is-ride' : ''}`} style={style} aria-labelledby="journey-h">
      <div className="journey-pin">
        <div className="journey-head">
          <p className="eyebrow">Experience</p>
          <h2 id="journey-h">The road so far</h2>
          {ride && (
            <div className="journey-bar" aria-hidden>
              <span />
            </div>
          )}
        </div>
        <ol ref={track} className="journey-track" style={ride ? { transform: `translate3d(${-progress * shift}px,0,0)` } : undefined}>
          {roles.map((r, i) => {
            const [a1, a2] = COLORS[i % COLORS.length]
            const near = ride ? Math.max(0, 1 - Math.abs(progress * (roles.length - 1) - i)) : 1
            return (
              <li
                key={`${r.title}-${r.period}`}
                className={`card journey-card${ride ? '' : ' reveal'}`}
                style={{ '--a1': a1, '--a2': a2, '--near': near } as CSSProperties}
              >
                <span className="journey-num" aria-hidden>
                  {String(roles.length - i).padStart(2, '0')}
                </span>
                <p className="journey-period">{r.period}</p>
                <h3>{r.title}</h3>
                <p className="journey-org">
                  {r.org}
                  {r.place && ` · ${r.place}`}
                </p>
                <ul>
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
