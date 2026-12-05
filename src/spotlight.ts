import { useEffect } from 'react'

/**
 * Cards light up where the cursor is: sets --sx / --sy on the hovered `.card`, which
 * its ::before (border glow) and ::after (inner glow) read. Cards marked `.tilt` also
 * get --tx / --ty (-0.5 … 0.5) and lean toward the cursor. One listener for the page.
 */
export function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let last: PointerEvent | null = null
    let tilted: HTMLElement | null = null
    const untilt = () => {
      tilted?.style.removeProperty('--tx')
      tilted?.style.removeProperty('--ty')
      tilted = null
    }
    const apply = () => {
      frame = 0
      const e = last
      if (!e || !(e.target instanceof Element)) return
      const card = e.target.closest<HTMLElement>('.card')
      if (tilted && tilted !== card) untilt()
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--sx', `${e.clientX - r.left}px`)
      card.style.setProperty('--sy', `${e.clientY - r.top}px`)
      if (card.classList.contains('tilt') && !reduced) {
        card.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
        card.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
        tilted = card
      }
    }
    const onMove = (e: PointerEvent) => {
      last = e
      if (!frame) frame = requestAnimationFrame(apply)
    }
    const onLeave = () => untilt()
    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])
}
