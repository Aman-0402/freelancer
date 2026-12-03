import { describe, expect, it } from 'vitest'
import { steer } from './steer'

describe('steer', () => {
  it('turns velocity toward the target', () => {
    const pos = { x: 0, y: 1, z: 0 }
    const vel = { x: 1, y: 0, z: 0 }
    const target = { x: 0, y: 1, z: 5 }
    const next = steer(pos, vel, target, 2, 0.5)
    expect(next.z).toBeGreaterThan(vel.z)
  })
  it('never exceeds max speed', () => {
    const next = steer({ x: 0, y: 0, z: 0 }, { x: 3, y: 0, z: 0 }, { x: 100, y: 0, z: 0 }, 2, 5)
    expect(Math.hypot(next.x, next.y, next.z)).toBeLessThanOrEqual(2 + 1e-9)
  })
  it('returns unchanged velocity when already at target', () => {
    const vel = { x: 0.5, y: 0, z: 0 }
    expect(steer({ x: 1, y: 1, z: 1 }, vel, { x: 1, y: 1, z: 1 }, 2, 0.5)).toEqual(vel)
  })
})
