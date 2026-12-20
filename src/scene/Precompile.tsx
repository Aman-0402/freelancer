import { useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'

/**
 * Builds the scene's shaders in the background before the first frame. Compiling them
 * during the first draw freezes the page on a first visit. Keep the canvas's frameloop
 * at 'never' until `onReady`.
 */
export function Precompile({ onReady }: { onReady: () => void }) {
  const get = useThree((s) => s.get)
  // The latest callback, without restarting the compile when the parent re-renders.
  const ready = useRef(onReady)
  ready.current = onReady
  useEffect(() => {
    let live = true
    const { gl, scene, camera } = get()
    gl.compileAsync(scene, camera)
      .catch(() => {})
      .then(() => {
        if (!live) return
        ready.current()
        get().invalidate()
      })
    return () => {
      live = false
    }
  }, [get])
  return null
}
