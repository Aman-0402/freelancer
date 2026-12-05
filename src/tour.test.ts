import { describe, expect, it } from 'vitest'
import { activeCallout, ENTER, HOLD, sectionProgress, tourFrame } from './tour'

describe('sectionProgress', () => {
  it('is 0 before the section reaches the top and 1 once its end is in view', () => {
    expect(sectionProgress(200, 3000, 900)).toBe(0)
    expect(sectionProgress(0, 3000, 900)).toBe(0)
    expect(sectionProgress(-2100, 3000, 900)).toBe(1)
    expect(sectionProgress(-5000, 3000, 900)).toBe(1)
  })
  it('is halfway at half the travel', () => {
    expect(sectionProgress(-1050, 3000, 900)).toBeCloseTo(0.5)
  })
  it('is 0 when the section is no taller than the viewport', () => {
    expect(sectionProgress(-100, 800, 900)).toBe(0)
  })
})

describe('tourFrame', () => {
  it('starts tilted with the page at its top', () => {
    expect(tourFrame(0)).toEqual({ enter: 0, scroll: 0 })
  })
  it('is flat once the entrance is done, page still at top', () => {
    const f = tourFrame(ENTER)
    expect(f.enter).toBeCloseTo(1)
    expect(f.scroll).toBe(0)
  })
  it('reaches the page bottom before the end, then holds', () => {
    expect(tourFrame(1 - HOLD).scroll).toBeCloseTo(1)
    expect(tourFrame(1).scroll).toBe(1)
  })
})

describe('activeCallout', () => {
  it('shows none before the page starts scrolling', () => {
    expect(activeCallout(0, 4)).toBe(-1)
  })
  it('steps through the highlights evenly', () => {
    expect(activeCallout(0.1, 4)).toBe(0)
    expect(activeCallout(0.3, 4)).toBe(1)
    expect(activeCallout(0.6, 4)).toBe(2)
    expect(activeCallout(1, 4)).toBe(3)
  })
})
