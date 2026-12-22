/** Where the floating project screens sit in the work-page scene. */

export interface ScreenSpot {
  x: number
  y: number
  z: number
  /** Sideways drift speed, world units per second (sign = direction). */
  speed: number
  /** Small resting tilt so the screens don't look like a grid. */
  rotY: number
  rotZ: number
}

/** Small deterministic PRNG so the layout is the same on every visit. */
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A random few of the items, so the scene stays calm and shows something different each visit. */
export function pickScreens<T>(items: T[], count: number, rand: () => number = Math.random): T[] {
  const pool = items.slice()
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

/** Lanes (height, depth) the screens drift along; the middle band stays clear for the title. */
const LANES: [number, number][] = [
  [3.7, -4],
  [-3.7, -4.5],
  [2.9, -10],
  [-3, -9.5],
  [4.6, -15],
  [-4.6, -14.5],
]
/**
 * Spread `count` screens over the lanes, evenly along each lane, so they drift past
 * at different depths. `span` is how wide a lane is before a screen wraps around.
 */
export function screenLayout(count: number, span: number, seed = 7): ScreenSpot[] {
  const rand = mulberry32(seed)
  const perLane: number[] = LANES.map(() => 0)
  const lanes = Array.from({ length: count }, (_, i) => i % LANES.length)
  lanes.forEach((l) => perLane[l]++)
  const seen: number[] = LANES.map(() => 0)
  return lanes.map((l) => {
    const [y, z] = LANES[l]
    const k = seen[l]++
    const slot = (k + 0.5 + (l % 2) * 0.35) / perLane[l]
    const dir = l % 2 === 0 ? 1 : -1
    return {
      x: -span / 2 + slot * span,
      y: y + (rand() - 0.5) * 0.6,
      z: z + (rand() - 0.5) * 1.2,
      speed: dir * (0.18 + rand() * 0.12),
      rotY: (rand() - 0.5) * 0.5,
      rotZ: (rand() - 0.5) * 0.08,
    }
  })
}

/** Wrap x into [-span/2, span/2). */
export function wrapX(x: number, span: number): number {
  const h = span / 2
  return ((((x + h) % span) + span) % span) - h
}
