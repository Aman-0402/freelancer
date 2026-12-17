import { useEffect, useState } from 'react'

/** Whether an element is in the viewport, so a 3D canvas can stop drawing once scrolled past. */
export function useOnScreen(): [(el: Element | null) => void, boolean] {
  const [el, setEl] = useState<Element | null>(null)
  const [onScreen, setOnScreen] = useState(true)
  useEffect(() => {
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [el])
  return [setEl, onScreen]
}
