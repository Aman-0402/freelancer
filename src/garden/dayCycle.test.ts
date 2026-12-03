import { describe, expect, it } from 'vitest'
import { CYCLE_SECONDS, sampleDayCycle } from './dayCycle'

const HEX = /^#[0-9a-f]{6}$/

describe('sampleDayCycle', () => {
  it('loops every cycle', () => {
    expect(sampleDayCycle(0)).toEqual(sampleDayCycle(CYCLE_SECONDS))
    expect(sampleDayCycle(30)).toEqual(sampleDayCycle(30 + CYCLE_SECONDS * 3))
  })
  it('is darker and glowier at dusk', () => {
    const golden = sampleDayCycle(0)
    const dusk = sampleDayCycle(CYCLE_SECONDS / 2)
    expect(dusk.lightIntensity).toBeLessThan(golden.lightIntensity)
    expect(dusk.bloom).toBeGreaterThan(golden.bloom)
  })
  it('returns hex colors', () => {
    for (const t of [0, 17, 45, 90, 133]) {
      const s = sampleDayCycle(t)
      expect(s.skyTop).toMatch(HEX)
      expect(s.skyBottom).toMatch(HEX)
      expect(s.light).toMatch(HEX)
      expect(s.fog).toMatch(HEX)
    }
  })
  it('handles negative time', () => {
    expect(sampleDayCycle(-10)).toEqual(sampleDayCycle(CYCLE_SECONDS - 10))
  })
})
