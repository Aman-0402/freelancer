import { describe, expect, it } from 'vitest'
import { DUST, developerShape, mulberry32, trainerShape, websiteShape } from './shapes'

const SHAPES = { websiteShape, trainerShape, developerShape }

describe.each(Object.entries(SHAPES))('%s', (_, make) => {
  const n = 2000
  const pts = make(n, mulberry32(1))

  it('returns exactly n finite points', () => {
    expect(pts.length).toBe(n * 3)
    expect(pts.every(Number.isFinite)).toBe(true)
  })

  it('keeps the solid shape compact, with only the dust share far out', () => {
    let far = 0
    for (let i = 0; i < n; i++) {
      const d = Math.hypot(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2])
      if (d > 3.1) far++
    }
    expect(far / n).toBeLessThan(DUST + 0.03)
    expect(far / n).toBeGreaterThan(DUST - 0.03)
  })

  it('is deterministic for a seed', () => {
    expect(make(50, mulberry32(7))).toEqual(make(50, mulberry32(7)))
  })
})
