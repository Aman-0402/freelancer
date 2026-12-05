import { useEffect, useState } from 'react'

/**
 * True once the element matching `selector` has scrolled up to `fraction` of the
 * viewport height from the top. False while it's lower, or if it doesn't exist.
 * Re-checks when `key` changes (e.g. the route), since the element may be new.
 */
export function useScrolledTo(selector: string, fraction: number, key: string): boolean {
  const [past, setPast] = useState(false)
  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const el = document.querySelector(selector)
      setPast(!!el && el.getBoundingClientRect().top <= window.innerHeight * fraction)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [selector, fraction, key])
  return past
}

/**
 * Adds `is-visible` to every `.reveal` element as it enters the viewport.
 * Each element reveals once and stays visible. Re-scans whenever `key` changes (e.g. the route),
 * and picks up elements mounted later (pages that load lazily, tab panels).
 */
export function useReveal(key: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const mo = new MutationObserver((records) => {
      for (const r of records)
        for (const n of r.addedNodes) {
          if (!(n instanceof HTMLElement)) continue
          if (n.matches('.reveal:not(.is-visible)')) io.observe(n)
          n.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)').forEach((el) => io.observe(el))
        }
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [key])
}
