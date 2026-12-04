import { forwardRef, useEffect, useRef } from 'react'
import { Link } from 'wouter'

const LINES = [
  { need: 'Need a', word: 'Trainer?', href: '/training' },
  { need: 'Need a', word: 'Website?', href: '/services' },
  { need: 'Need a', word: 'Developer?', href: '/about' },
] as const

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

/**
 * Full-screen block letters after the garden. The section pins while you scroll;
 * each outlined line fills solid, left to right, one after another. Each line links
 * to the page that answers it.
 */
export const NeedStatement = forwardRef<HTMLElement>(function NeedStatement(_, outerRef) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const lineRefs = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const set = (a: HTMLAnchorElement, f: number) => {
      // Share of the line taken by "Need a ", so the fill sweeps across both parts continuously.
      const split = Number(a.dataset.split)
      a.style.setProperty('--f1', String(clamp01(f / split)))
      a.style.setProperty('--f2', String(clamp01((f - split) / (1 - split))))
      a.classList.toggle('is-lit', f >= 1)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lineRefs.current.forEach((a) => a && set(a, 1))
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const travel = r.height - window.innerHeight
      const p = travel > 0 ? clamp01(-r.top / travel) : 1
      // Lines fill across 5%–85% of the pinned scroll, then everything holds.
      const q = clamp01((p - 0.05) / 0.8) * LINES.length
      lineRefs.current.forEach((a, i) => a && set(a, clamp01(q - i)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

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
        <div className="need-lines">
          {LINES.map((l, i) => (
            <Link
              key={l.word}
              href={l.href}
              ref={(a: HTMLAnchorElement | null) => (lineRefs.current[i] = a)}
              className="need-line"
              data-split={(l.need.length + 1) / (l.need.length + 1 + l.word.length)}
            >
              <span className="need-a">{l.need} </span>
              <span className="need-w">{l.word}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
})
