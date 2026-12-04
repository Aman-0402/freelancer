/**
 * Point clouds for the slide-2 particle shapes. Pure: tested in shapes.test.ts.
 * Every shape returns exactly `n` points (x, y, z) so particles map 1:1 between shapes.
 */

export type Rand = () => number
type Vec = [number, number, number]
interface Part {
  weight: number
  sample: (r: Rand) => Vec
}

/** Share of points that float around as dust instead of forming the shape. */
export const DUST = 0.12

export function mulberry32(seed: number): Rand {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const jitter = (r: Rand, s: number) => (r() - 0.5) * s

/** Filled rectangle in the plane z = cz. */
const rect = (cx: number, cy: number, cz: number, w: number, h: number): Part['sample'] => (r) => [
  cx + (r() - 0.5) * w,
  cy + (r() - 0.5) * h,
  cz + jitter(r, 0.04),
]

/** Rectangle outline, with a little thickness. */
const frame = (cx: number, cy: number, cz: number, w: number, h: number, t = 0.06): Part['sample'] => (r) => {
  const per = 2 * (w + h)
  let d = r() * per
  let x: number
  let y: number
  if (d < w) [x, y] = [d - w / 2, h / 2]
  else if ((d -= w) < h) [x, y] = [w / 2, h / 2 - d]
  else if ((d -= h) < w) [x, y] = [w / 2 - d, -h / 2]
  else [x, y] = [-w / 2, -h / 2 + (d - w)]
  return [cx + x + jitter(r, t), cy + y + jitter(r, t), cz + jitter(r, t)]
}

/** Thick stroke from a to b: points inside a capsule of the given radius. */
const stroke = (a: Vec, b: Vec, radius: number): Part['sample'] => (r) => {
  const t = r()
  // Uniform-ish point in a ball.
  let x: number, y: number, z: number
  do {
    x = r() * 2 - 1
    y = r() * 2 - 1
    z = r() * 2 - 1
  } while (x * x + y * y + z * z > 1)
  return [a[0] + (b[0] - a[0]) * t + x * radius, a[1] + (b[1] - a[1]) * t + y * radius, a[2] + (b[2] - a[2]) * t + z * radius]
}

const disc = (cx: number, cy: number, cz: number, radius: number): Part['sample'] => (r) => {
  const a = r() * Math.PI * 2
  const d = Math.sqrt(r()) * radius
  return [cx + Math.cos(a) * d, cy + Math.sin(a) * d, cz]
}

function build(parts: Part[], n: number, r: Rand, tilt = 0): Float32Array {
  const out = new Float32Array(n * 3)
  const solid = Math.round(n * (1 - DUST))
  const total = parts.reduce((s, p) => s + p.weight, 0)
  const cos = Math.cos(tilt)
  const sin = Math.sin(tilt)
  for (let i = 0; i < n; i++) {
    let p: Vec
    if (i < solid) {
      let pick = r() * total
      let part = parts[parts.length - 1]
      for (const candidate of parts) {
        if ((pick -= candidate.weight) <= 0) {
          part = candidate
          break
        }
      }
      p = part.sample(r)
      // Tilt toward the camera around X, so flat shapes show their top.
      const y = p[1] * cos - p[2] * sin
      const z = p[1] * sin + p[2] * cos
      p = [p[0], y, z]
    } else {
      // Dust: a loose shell around the shape.
      const a = r() * Math.PI * 2
      const u = r() * 2 - 1
      const d = 3.2 + r() * 2.8
      const s = Math.sqrt(1 - u * u)
      p = [Math.cos(a) * s * d * 1.3, u * d * 0.75, Math.sin(a) * s * d * 0.6]
    }
    out.set(p, i * 3)
  }
  // Shuffle so particles fly to random parts of the next shape (a swirl, not a slide).
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    for (let k = 0; k < 3; k++) [out[i * 3 + k], out[j * 3 + k]] = [out[j * 3 + k], out[i * 3 + k]]
  }
  return out
}

/** A browser window: frame, title bar with three dots, hero block, text lines, and a floating card. */
export function websiteShape(n: number, r: Rand): Float32Array {
  return build(
    [
      { weight: 3, sample: frame(0, 0, 0, 4.6, 3.2) },
      { weight: 0.6, sample: frame(0, 1.25, 0, 4.6, 0.001, 0.05) },
      { weight: 0.15, sample: disc(-2.0, 1.42, 0, 0.09) },
      { weight: 0.15, sample: disc(-1.72, 1.42, 0, 0.09) },
      { weight: 0.15, sample: disc(-1.44, 1.42, 0, 0.09) },
      { weight: 1.8, sample: rect(-0.75, 0.45, 0, 2.6, 1.05) },
      { weight: 0.5, sample: stroke([-2.0, -0.45, 0], [0.4, -0.45, 0], 0.05) },
      { weight: 0.4, sample: stroke([-2.0, -0.78, 0], [0.0, -0.78, 0], 0.05) },
      { weight: 0.3, sample: stroke([-2.0, -1.11, 0], [-0.6, -1.11, 0], 0.05) },
      { weight: 1.4, sample: rect(1.5, -0.25, 0.55, 1.25, 1.7) },
      { weight: 0.8, sample: frame(1.5, -0.25, 0.55, 1.25, 1.7, 0.05) },
    ],
    n,
    r,
  )
}

/** A graduation cap: diamond board on a round cap, button and a hanging tassel. Tilted to show the board. */
export function trainerShape(n: number, r: Rand): Float32Array {
  const half = 1.75
  const board: Part['sample'] = (rr) => {
    // Square rotated 45° in the XZ plane, thin in Y.
    const u = (rr() - 0.5) * 2 * half
    const v = (rr() - 0.5) * 2 * half
    const c = Math.SQRT1_2
    return [(u - v) * c, 0.55 + jitter(rr, 0.08), (u + v) * c]
  }
  const cap: Part['sample'] = (rr) => {
    const a = rr() * Math.PI * 2
    const y = -0.65 + rr() * 1.15
    const radius = 1.05 + (0.55 - y) * 0.06
    return [Math.cos(a) * radius, y, Math.sin(a) * radius]
  }
  const corner: Vec = [half * Math.SQRT2 * 0.92, 0.6, 0]
  return build(
    [
      { weight: 3.2, sample: board },
      { weight: 1.9, sample: cap },
      { weight: 0.25, sample: disc(0, 0.62, 0, 0.16) },
      { weight: 0.35, sample: stroke([0, 0.64, 0], corner, 0.035) },
      { weight: 0.35, sample: stroke(corner, [corner[0], -0.9, 0], 0.035) },
      { weight: 0.3, sample: stroke([corner[0], -0.9, 0], [corner[0], -1.4, 0], 0.13) },
    ],
    n,
    r,
    0.55,
  )
}

/** Code brackets "</>" as thick 3D strokes. */
export function developerShape(n: number, r: Rand): Float32Array {
  const w = 0.2
  return build(
    [
      { weight: 1, sample: stroke([-1.25, 1.0, 0], [-2.35, 0, 0], w) },
      { weight: 1, sample: stroke([-2.35, 0, 0], [-1.25, -1.0, 0], w) },
      { weight: 1.5, sample: stroke([0.55, 1.35, 0], [-0.55, -1.35, 0], w) },
      { weight: 1, sample: stroke([1.25, 1.0, 0], [2.35, 0, 0], w) },
      { weight: 1, sample: stroke([2.35, 0, 0], [1.25, -1.0, 0], w) },
    ],
    n,
    r,
  )
}
