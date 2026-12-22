import { describe, expect, it } from 'vitest'
import { mulberry32, pickScreens, screenLayout, wrapX } from './layout'

describe('screenLayout', () => {
  it('places every screen, the same way each time', () => {
    const a = screenLayout(14, 30)
    expect(a).toHaveLength(14)
    expect(screenLayout(14, 30)).toEqual(a)
  })
  it('keeps the middle band clear for the title', () => {
    // Near lanes only; the farthest lane may cross the middle, small and behind the text.
    for (const s of screenLayout(14, 30).filter((s) => s.z > -16)) expect(Math.abs(s.y)).toBeGreaterThan(1.5)
  })
  it('starts screens inside the lane', () => {
    for (const s of screenLayout(14, 30)) expect(Math.abs(s.x)).toBeLessThanOrEqual(15)
  })
  it('drifts neighbouring lanes in opposite directions', () => {
    const [a, b] = screenLayout(2, 30)
    expect(Math.sign(a.speed)).not.toBe(Math.sign(b.speed))
  })
})

describe('wrapX', () => {
  it('leaves values inside the span alone', () => {
    expect(wrapX(3, 30)).toBe(3)
    expect(wrapX(-14, 30)).toBe(-14)
  })
  it('wraps past either edge', () => {
    expect(wrapX(16, 30)).toBe(-14)
    expect(wrapX(-16, 30)).toBe(14)
  })
})

describe('mulberry32', () => {
  it('gives numbers in [0, 1)', () => {
    const r = mulberry32(1)
    for (let i = 0; i < 100; i++) {
      const v = r()
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
  })
})

describe('pickScreens', () => {
  const all = Array.from({ length: 20 }, (_, i) => i)
  it('returns only the count asked for, with no repeats', () => {
    const few = pickScreens(all, 9)
    expect(few).toHaveLength(9)
    expect(new Set(few).size).toBe(9)
  })
  it('is random: different seeds pick different screens', () => {
    expect(pickScreens(all, 9, mulberry32(1))).not.toEqual(pickScreens(all, 9, mulberry32(2)))
  })
  it('keeps everything when there are fewer than asked', () => {
    expect(pickScreens([1, 2], 9)).toHaveLength(2)
  })
})
