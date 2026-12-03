import { Ray, Vector3 } from 'three'
import { sampleDayCycle, type DayState } from './dayCycle'

export interface Burst {
  x: number
  y: number
  z: number
}

/**
 * Mutable per-frame scene state shared between garden components.
 * Kept outside React state on purpose: it changes every frame.
 */
export const garden = {
  time: 0,
  day: sampleDayCycle(0) as DayState,
  /** Cursor projected onto a plane at flower-head height. */
  pointer: new Vector3(0, 1, 0),
  pointerActive: false,
  /** Camera ray through the cursor, for hover tests. */
  ray: new Ray(),
  scatterOrigin: new Vector3(),
  scatterUntil: -1,
  /** World positions of flower heads, filled by FlowerField. */
  flowerHeads: [] as Vector3[],
  /** Pollen bursts waiting to be spawned. */
  bursts: [] as Burst[],
}

/** Uniforms shared by every wind-swayed material. Update once per frame. */
export const windUniforms = {
  uTime: { value: 0 },
  uWind: { value: 1 },
  /** 0 = day, 1 = night. Flowers glow brighter at night. */
  uNight: { value: 0 },
}
