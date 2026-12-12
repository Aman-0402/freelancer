import { describe, expect, it } from 'vitest'
import { inClearZone, placeFlowers } from './placement'

const opts = { total: 300, radius: 14, minSpacing: 0.55 }

describe('placeFlowers', () => {
  const flowers = placeFlowers(42, opts)

  it('is deterministic for a seed', () => {
    expect(placeFlowers(42, opts)).toEqual(flowers)
    expect(placeFlowers(7, opts)).not.toEqual(flowers)
  })
  it('places close to the requested count', () => {
    expect(flowers.length).toBeLessThanOrEqual(300)
    expect(flowers.length).toBeGreaterThanOrEqual(240)
  })
  it('keeps flowers inside the radius and out of the clear zone', () => {
    for (const f of flowers) {
      expect(Math.hypot(f.x, f.z)).toBeLessThanOrEqual(14)
      expect(inClearZone(f.x, f.z)).toBe(false)
    }
  })
  it('respects minimum spacing', () => {
    for (let i = 0; i < flowers.length; i++) {
      for (let j = i + 1; j < flowers.length; j++) {
        const d = Math.hypot(flowers[i].x - flowers[j].x, flowers[i].z - flowers[j].z)
        expect(d).toBeGreaterThanOrEqual(0.55 - 1e-9)
      }
    }
  })
  it('includes all three species', () => {
    const species = new Set(flowers.map((f) => f.species))
    expect(species).toEqual(new Set(['sunflower', 'rose', 'tulip']))
  })
})

it('keeps sunflowers on both sides of the view at every quality tier', () => {
  for (const total of [600, 300, 120]) {
    const sunflowers = placeFlowers(2026, { total, radius: 14, minSpacing: 0.5 }).filter((f) => f.species === 'sunflower')
    const right = sunflowers.filter((f) => f.x > 0).length / sunflowers.length
    expect(right).toBeGreaterThan(0.3)
    expect(right).toBeLessThan(0.7)
  }
})
