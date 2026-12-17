import { describe, expect, it } from 'vitest'
import { crowdSize, newWalker, walkerAt } from './walk'

describe('walking crowd', () => {
  it('walks from just off one side to the other', () => {
    const right = newWalker(0, 0, () => 0.9)
    expect(right.dir).toBe(1)
    expect(walkerAt(right, 1000, 100).x).toBe(-100)
    expect(walkerAt({ ...right, progress: 1 }, 1000, 100).x).toBe(1000)
    const left = newWalker(0, 0, () => 0.1)
    expect(left.dir).toBe(-1)
    expect(walkerAt(left, 1000, 100).x).toBe(1100)
    expect(walkerAt({ ...left, progress: 1 }, 1000, 100).x).toBe(0)
  })

  it('bobs no higher than 10px', () => {
    const w = newWalker(0)
    for (let p = 0; p <= 1; p += 0.013) {
      const { bob } = walkerAt({ ...w, progress: p }, 1000, 100)
      expect(bob).toBeLessThanOrEqual(0)
      expect(bob).toBeGreaterThanOrEqual(-10)
    }
  })

  it('keeps the crowd small on phones', () => {
    expect(crowdSize(390)).toBe(30)
    expect(crowdSize(1920)).toBe(105)
  })
})
