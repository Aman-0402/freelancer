import { describe, expect, it } from 'vitest'
import { clock } from './clock'

describe('clock', () => {
  it('formats seconds as m:ss', () => {
    expect(clock(0)).toBe('0:00')
    expect(clock(7.9)).toBe('0:07')
    expect(clock(75)).toBe('1:15')
  })

  it('shows zero before the length is known', () => {
    expect(clock(NaN)).toBe('0:00')
    expect(clock(Infinity)).toBe('0:00')
  })
})
