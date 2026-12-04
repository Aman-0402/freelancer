import { useEffect, useRef } from 'react'
import { countFrame, parseStat } from '../countUp'

const DURATION_MS = 1800

/**
 * A number that counts up from zero the first time it scrolls into view.
 * Renders the final value first, so it reads right without JS or with reduced motion.
 */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    const stat = parseStat(value)
    if (!el || !stat || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.textContent = countFrame(stat, 0)
    let frame = 0
    let timer = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        timer = window.setTimeout(() => {
          const start = performance.now()
          const tick = (now: number) => {
            const t = (now - start) / DURATION_MS
            el.textContent = countFrame(stat, t)
            if (t < 1) frame = requestAnimationFrame(tick)
          }
          frame = requestAnimationFrame(tick)
        }, delay)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      el.textContent = value
    }
  }, [value, delay])
  return <span ref={ref}>{value}</span>
}
