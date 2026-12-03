import { Ray, Vector2, Vector3 } from 'three'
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
  /** Moon center in world space, kept current by Moon. */
  moonPos: new Vector3(9, 11, -38),
  /** Time the moon was last clicked. */
  flareStart: -100,
  /** Butterflies fly up toward the moon until this time. */
  moonCallUntil: -1,
}

/** Moon flare strength: 1 right after a click, fading to 0 over ~2 s. */
export function moonFlare(): number {
  return Math.exp(-Math.max(garden.time - garden.flareStart, 0) * 1.6)
}

/** Uniforms shared by garden materials. Update once per frame. */
export const windUniforms = {
  uTime: { value: 0 },
  uWind: { value: 1 },
  /** 0 = day, 1 = night. Flowers glow brighter at night. */
  uNight: { value: 0 },
  /** Moon-click shockwave: start time and ground-plane (x, z) origin. */
  uShockStart: { value: -100 },
  uShockCenter: { value: new Vector2(9, -38) },
}
