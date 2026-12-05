import { useEffect, useState } from 'react'

function hasWebGL(): boolean {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

const WIDE = '(min-width: 760px)'

/**
 * Whether to draw the 3D page headers: only on tablets and up with WebGL. Phones get
 * a plain, fast header instead.
 */
export function use3D(): boolean {
  const [webgl] = useState(hasWebGL)
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches)
  useEffect(() => {
    const mq = window.matchMedia(WIDE)
    const sync = () => setWide(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return webgl && wide
}

export const reducedMotionNow = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
