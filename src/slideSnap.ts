import { type RefObject, useEffect } from 'react'

/** How long one slide glide locks further input, in ms. */
const GLIDE_MS = 900
/** Pixels of tolerance for "at the top of the second slide". */
const EDGE = 4

/**
 * Home page: the garden and the next section behave like slides. Scrolling down
 * anywhere on the garden glides to the top of `target`; scrolling up from the top of
 * `target` (or anywhere on the garden) glides back to the garden. Below that,
 * scrolling is normal. Works for wheel, touch swipes and keyboard.
 */
export function useSlideSnap(target: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lockUntil = 0

    const targetTop = () => (target.current ? target.current.getBoundingClientRect().top + window.scrollY : 0)
    /** 'garden': above the second slide. 'start': exactly at its top. null: further down (normal scrolling). */
    const zone = (): 'garden' | 'start' | null => {
      const y = window.scrollY
      const t = targetTop()
      if (y < t - EDGE) return 'garden'
      if (y <= t + EDGE) return 'start'
      return null
    }
    const glide = (y: number) => {
      lockUntil = performance.now() + GLIDE_MS
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
    }
    /** Act on a scroll intent. Returns true when it took over (caller should cancel the native scroll). */
    const intent = (down: boolean): boolean => {
      const z = zone()
      if (z === 'garden') {
        glide(down ? targetTop() : 0)
        return true
      }
      if (z === 'start' && !down) {
        glide(0)
        return true
      }
      return false
    }
    const gliding = () => performance.now() < lockUntil

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 2) return
      if (gliding()) {
        if (zone() !== null) e.preventDefault()
        return
      }
      if (intent(e.deltaY > 0)) e.preventDefault()
    }

    let touchY: number | null = null
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches.length === 1 ? e.touches[0].clientY : null
    }
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return
      const down = touchY - e.touches[0].clientY > 0
      const z = zone()
      // Hold the page still while a swipe that will glide is in progress.
      if (gliding() ? z !== null : z === 'garden' || (z === 'start' && !down)) e.preventDefault()
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (touchY === null || gliding()) return
      const dy = touchY - e.changedTouches[0].clientY
      touchY = null
      if (Math.abs(dy) > 30) intent(dy > 0)
    }

    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return
      const down = ['ArrowDown', 'PageDown', ' '].includes(e.key) && !e.shiftKey
      const up = ['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey)
      if (!down && !up) return
      if (gliding()) {
        if (zone() !== null) e.preventDefault()
        return
      }
      if (intent(down)) e.preventDefault()
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('keydown', onKey)
    }
  }, [target])
}
