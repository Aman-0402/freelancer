import { useEffect, useState } from 'react'

const EVENTS = ['pointerdown', 'touchstart', 'wheel', 'keydown', 'scroll'] as const

/**
 * True at once on tablets and up. On phones it turns true at the first touch or scroll,
 * so Home shows its still picture first and loads the 3D only for a visitor who is there.
 */
export function useEngaged(): boolean {
  const [engaged, setEngaged] = useState(() => window.matchMedia('(min-width: 760px)').matches)
  useEffect(() => {
    if (engaged) return
    const on = () => setEngaged(true)
    const options = { capture: true, passive: true }
    EVENTS.forEach((e) => window.addEventListener(e, on, options))
    return () => EVENTS.forEach((e) => window.removeEventListener(e, on, options))
  }, [engaged])
  return engaged
}
