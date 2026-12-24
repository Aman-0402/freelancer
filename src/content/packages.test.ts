import { describe, expect, it } from 'vitest'
import { HOSTING_NOTE, PACKAGES, STARTING_PRICE, priceLabel } from './packages'

const plan = (name: string) => PACKAGES.find((p) => p.name === name)!
const has = (name: string, word: RegExp) => plan(name).features.some((f) => word.test(f))

describe('website packages', () => {
  it('cost 5k, 12k, 20k and 35k+, in that order', () => {
    expect(STARTING_PRICE).toBe('₹5,000')
    expect(PACKAGES.map((p) => p.price)).toEqual([5000, 12000, 20000, 35000])
    expect(PACKAGES.map(priceLabel)).toEqual(['₹5,000', '₹12,000', '₹20,000', '₹35,000+'])
  })

  it('gives more pages for more money', () => {
    const pages = PACKAGES.map((p) => p.pages)
    expect(pages).toEqual([...pages].sort((a, b) => a - b))
  })

  it('includes a year of hosting from 12k, with the domain paid by the client', () => {
    expect(has('Starter', /hosting included/i)).toBe(false)
    expect(has('Basic', /hosting included for the first year/i)).toBe(true)
    expect(has('Basic', /bought in your name and paid by you/i)).toBe(true)
    // Business and Premium keep it by building on the plan below.
    expect(has('Business', /everything in basic/i)).toBe(true)
    expect(has('Premium', /everything in business/i)).toBe(true)
    expect(HOSTING_NOTE).toMatch(/₹12,000/)
    expect(HOSTING_NOTE).toMatch(/you pay for it/)
  })

  it('starts the backend and admin dashboard at 20k', () => {
    for (const name of ['Starter', 'Basic']) expect(has(name, /backend|dashboard/i)).toBe(false)
    expect(has('Business', /backend and database/i)).toBe(true)
    expect(has('Business', /admin dashboard/i)).toBe(true)
    expect(has('Premium', /bigger admin dashboard/i)).toBe(true)
  })

  it('has light 3D at 20k and premium 3D with custom work at 35k+', () => {
    expect(has('Basic', /3D/)).toBe(false)
    expect(has('Business', /light 3D/i)).toBe(true)
    expect(has('Premium', /premium 3D/i)).toBe(true)
    expect(has('Premium', /custom/i)).toBe(true)
  })

  it('gives every plan two months of free support after delivery', () => {
    expect(PACKAGES.map((p) => p.supportMonths)).toEqual([2, 2, 2, 2])
  })
})
