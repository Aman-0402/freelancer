import { describe, expect, it } from 'vitest'
import { configFor, detectTier, stepDown, TIERS } from './quality'

describe('detectTier', () => {
  it('picks high for wide screens with many cores', () => {
    expect(detectTier({ width: 1920, cores: 8, touch: false })).toBe('high')
  })
  it('picks medium for mid screens or few cores', () => {
    expect(detectTier({ width: 1366, cores: 4, touch: false })).toBe('medium')
    expect(detectTier({ width: 1920, cores: 2, touch: false })).toBe('medium')
  })
  it('picks low for phones', () => {
    expect(detectTier({ width: 390, cores: 8, touch: true })).toBe('low')
  })
  it('caps touch tablets at medium', () => {
    expect(detectTier({ width: 1024, cores: 8, touch: true })).toBe('medium')
  })
})

describe('stepDown', () => {
  it('steps one tier and floors at low', () => {
    expect(stepDown('high')).toBe('medium')
    expect(stepDown('medium')).toBe('low')
    expect(stepDown('low')).toBe('low')
  })
})

describe('configFor', () => {
  it('returns the tier table unchanged without reduced motion', () => {
    expect(configFor('high', false)).toEqual(TIERS.high)
  })
  it('halves butterflies with reduced motion', () => {
    expect(configFor('high', true).butterflies).toBe(6)
    expect(configFor('low', true).butterflies).toBe(3)
  })
  it('keeps counts decreasing by tier', () => {
    expect(TIERS.high.flowers).toBeGreaterThan(TIERS.medium.flowers)
    expect(TIERS.medium.flowers).toBeGreaterThan(TIERS.low.flowers)
  })
})
