import { forwardRef, useEffect, useRef, useState } from 'react'
import { Link } from 'wouter'
import { reelPosition } from '../reel'

const WORDS = [
  { word: 'Trainer?', href: '/training' },
  { word: 'Website?', href: '/services' },
  { word: 'Developer?', href: '/about' },
] as const
const N = WORDS.length
/** Reel strip: each move between words spins one full loop plus one slot (see reel.ts). */
const SLOTS = Array.from({ length: (N - 1) * (N + 1) + 1 }, (_, s) => s % N)

/**
 * Full-screen slide after the garden: "NEED A" stays put while the word beside it
 * is a slot-machine reel. Scrolling (the section is pinned) spins the reel through
 * every word and lands on the next one. The landed word links to its page.
 */
export const NeedStatement = forwardRef<HTMLElement>(function NeedStatement(_, outerRef) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stripRef = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    const strip = stripRef.current
    if (!el || !strip) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let lastPos = -1
    let lastT = performance.now()
    let blur = 0

    const render = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const travel = r.height - window.innerHeight
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0
      const { pos, landed } = reelPosition(p, N)
      const shown = reduce ? Math.round(pos) : pos

      // Motion blur from reel speed (slots per second), easing off when it stops.
      const now = performance.now()
      const dt = Math.max((now - lastT) / 1000, 1 / 120)
      const speed = lastPos < 0 ? 0 : Math.abs(shown - lastPos) / dt
      blur = reduce ? 0 : Math.min(7, Math.max(speed * 0.35, blur * 0.8))
      lastPos = shown
      lastT = now

      strip.style.transform = `translate3d(0, ${-shown}em, 0)`
      strip.style.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : ''
      setActive(landed)
      // Keep easing the blur out after scrolling stops.
      if (blur > 0.3) raf = requestAnimationFrame(render)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }
    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const current = WORDS[active]
  return (
    <section
      ref={(node) => {
        sectionRef.current = node
        if (typeof outerRef === 'function') outerRef(node)
        else if (outerRef) outerRef.current = node
      }}
      className="need"
      aria-label="How I can help"
    >
      <div className="need-sticky">
        <Link href={current.href} className={`need-line is-w${active}`} aria-label={`Need a ${current.word}`}>
          <span className="need-a" aria-hidden>
            Need a{' '}
          </span>
          <span className="need-reel" aria-hidden>
            <span className="need-strip" ref={stripRef}>
              {SLOTS.map((w, s) => (
                <span key={s} className={`need-w is-w${w}`}>
                  {WORDS[w].word}
                </span>
              ))}
            </span>
          </span>
        </Link>
      </div>
    </section>
  )
})
