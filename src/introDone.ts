import { useEffect, useState } from 'react'

/** Fired on window once the welcome screen has gone. */
export const INTRO_DONE = 'intro-done'

/** False while the welcome screen covers the page, so heavy 3D can wait and not stutter it. */
export function useIntroDone(): boolean {
  const [done, setDone] = useState(() => !document.documentElement.classList.contains('intro-pending'))
  useEffect(() => {
    const on = () => setDone(true)
    window.addEventListener(INTRO_DONE, on)
    return () => window.removeEventListener(INTRO_DONE, on)
  }, [])
  return done
}
