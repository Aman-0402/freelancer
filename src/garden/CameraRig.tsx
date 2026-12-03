import { useFrame } from '@react-three/fiber'
import { garden } from './store'

const BASE = { x: 0, y: 2.1, z: 9 }
// Looking slightly up leaves sky behind the hero text and the garden below it.
const LOOK = { x: 0, y: 1.75, z: 0 }

/**
 * Gentle parallax: the camera drifts about ±5° toward the cursor.
 * Without an active pointer (touch, idle) it drifts slowly on its own.
 * With reduced motion it stays still.
 */
export function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame(({ camera, pointer }, delta) => {
    let tx = BASE.x
    let ty = BASE.y
    if (!reducedMotion) {
      if (garden.pointerActive) {
        tx += pointer.x * 0.8
        ty += pointer.y * 0.35
      } else {
        tx += Math.sin(garden.time * 0.12) * 0.6
        ty += Math.sin(garden.time * 0.09) * 0.15
      }
    }
    const k = 1 - Math.exp(-Math.min(delta, 0.1) * 2.5)
    camera.position.x += (tx - camera.position.x) * k
    camera.position.y += (ty - camera.position.y) * k
    camera.position.z = BASE.z
    camera.lookAt(LOOK.x, LOOK.y, LOOK.z)
  })
  return null
}

export const CAMERA_START: [number, number, number] = [BASE.x, BASE.y, BASE.z]
