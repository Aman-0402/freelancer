import { useCallback, useEffect, useState } from 'react'
import { idFromHash } from './timeline'

function scrollToExplorer() {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('explore')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
}

/**
 * The open tab, kept in the URL hash so links like /services#ai open it and scroll to it.
 * `select` switches tab; `pick` switches and scrolls to the tabs (used by the 3D hero).
 */
export function useHashTab(ids: readonly string[]) {
  const [active, setActive] = useState(() => idFromHash(window.location.hash, ids) ?? ids[0])

  useEffect(() => {
    const fromHash = () => {
      const id = idFromHash(window.location.hash, ids)
      if (!id) return
      setActive(id)
      requestAnimationFrame(scrollToExplorer)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [ids])

  const select = useCallback((id: string) => {
    setActive(id)
    history.replaceState(null, '', `#${id}`)
  }, [])

  const pick = useCallback(
    (id: string) => {
      select(id)
      scrollToExplorer()
    },
    [select],
  )

  return { active, select, pick }
}
