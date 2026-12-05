import { describe, expect, it } from 'vitest'
import { countFrame, parseStat } from './countUp'

describe('parseStat', () => {
  it('splits a number from its suffix', () => {
    expect(parseStat('2000+')).toEqual({ prefix: '', n: 2000, suffix: '+', decimals: 0 })
  })
  it('keeps a prefix', () => {
    expect(parseStat('$40k')).toEqual({ prefix: '$', n: 40, suffix: 'k', decimals: 0 })
  })
  it('handles a bare number', () => {
    expect(parseStat('186')).toEqual({ prefix: '', n: 186, suffix: '', decimals: 0 })
  })
  it('keeps decimals, so a rating reads 4.8/5', () => {
    expect(parseStat('4.8/5')).toEqual({ prefix: '', n: 4.8, suffix: '/5', decimals: 1 })
  })
  it('returns null when there is no number', () => {
    expect(parseStat('many')).toBeNull()
  })
})

describe('countFrame', () => {
  const stat = { prefix: '', n: 2000, suffix: '+', decimals: 0 }
  it('starts at zero and ends at the value', () => {
    expect(countFrame(stat, 0)).toBe('0+')
    expect(countFrame(stat, 1)).toBe('2000+')
  })
  it('eases out: past halfway at the midpoint', () => {
    const mid = parseInt(countFrame(stat, 0.5), 10)
    expect(mid).toBeGreaterThan(1000)
    expect(mid).toBeLessThan(2000)
  })
  it('counts decimals with fixed places', () => {
    const rating = { prefix: '', n: 4.8, suffix: '/5', decimals: 1 }
    expect(countFrame(rating, 0)).toBe('0.0/5')
    expect(countFrame(rating, 1)).toBe('4.8/5')
    expect(countFrame(rating, 0.5)).toMatch(/^\d\.\d\/5$/)
  })
  it('clamps progress', () => {
    expect(countFrame(stat, 2)).toBe('2000+')
    expect(countFrame(stat, -1)).toBe('0+')
  })
})
