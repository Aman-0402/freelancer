import { describe, expect, it } from 'vitest'
import { PROJECTS } from './content/projects'
import { luminance, techIcon, techKind } from './techIcons'

describe('techIcon', () => {
  it('finds a logo and brand color, ignoring case', () => {
    const icon = techIcon('react')
    expect(icon.path).toBeTruthy()
    expect(icon.color).toBe('#61DAFB')
  })
  it('uses the text color for near-black brands', () => {
    expect(techIcon('three.js').color).toBeNull()
    expect(techIcon('JWT').color).toBeNull()
  })
  it('uses a lighter official shade for Django', () => {
    expect(techIcon('DRF').color).toBe('#44b78b')
  })
  it('falls back to a letter badge for unknown tech', () => {
    expect(techIcon('Zustand')).toEqual({ path: null, color: null })
  })
  it('has a logo for most of the stack used in projects', () => {
    const names = [...new Set(PROJECTS.flatMap((p) => p.stack))]
    const missing = names.filter((n) => !techIcon(n).path)
    expect(missing.sort()).toEqual(['Playwright', 'ReportLab', 'Zustand'])
  })
})

describe('luminance', () => {
  it('is 0 for black and 1 for white', () => {
    expect(luminance('000000')).toBe(0)
    expect(luminance('FFFFFF')).toBeCloseTo(1)
  })
})

describe('techKind', () => {
  it('labels every tech used in projects', () => {
    const names = [...new Set(PROJECTS.flatMap((p) => p.stack))]
    expect(names.filter((n) => techKind(n) === 'Tooling')).toEqual([])
  })
})
