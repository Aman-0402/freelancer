import { type CSSProperties, useEffect, useRef } from 'react'

/**
 * The name, huge, at the foot of every page. Letters light up and lift toward the
 * cursor as it passes over them; on touch screens a slow wave of light runs through
 * them instead. Letters rise in one after another when the footer scrolls into view.
 */
export function FooterWord({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const chars = [...text]
  const last = Math.max(1, chars.length - 1)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const letters = [...el.querySelectorAll<HTMLElement>('.fw-ch')]

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.classList.add('is-in')
        io.disconnect()
      },
      { threshold: 0.3 },
    )
    io.observe(el)

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || still) return () => io.disconnect()

    let centers: number[] = []
    let frame = 0
    let x = 0
    const measure = () => {
      centers = letters.map((l) => {
        const r = l.getBoundingClientRect()
        return r.left + r.width / 2
      })
    }
    const paint = () => {
      frame = 0
      const reach = el.clientWidth * 0.14
      letters.forEach((l, i) => {
        const d = Math.abs(x - centers[i]) / reach
        l.style.setProperty('--p', String(Math.max(0, 1 - d * d).toFixed(3)))
      })
    }
    const onEnter = () => {
      measure()
      el.classList.add('is-live')
    }
    const onMove = (e: PointerEvent) => {
      x = e.clientX
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onLeave = () => {
      el.classList.remove('is-live')
      letters.forEach((l) => l.style.setProperty('--p', '0'))
    }
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [text])

  return (
    <p ref={ref} className="footer-word" aria-hidden style={{ '--n': chars.length } as CSSProperties}>
      {chars.map((ch, i) =>
        ch === ' ' ? (
          <span key={i} className="fw-gap" />
        ) : (
          <span key={i} className="fw-ch" style={{ '--i': i, '--t': i / last } as CSSProperties}>
            {ch}
          </span>
        ),
      )}
    </p>
  )
}
