import { describe, expect, it } from 'vitest'
import { PACKAGES, STARTING_PRICE } from './packages'

describe('website packages', () => {
  it('start at 5,000 and go up in price', () => {
    expect(STARTING_PRICE).toBe('₹5,000')
    const prices = PACKAGES.map((p) => p.price)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })

  it('gives more pages for more money', () => {
    const pages = PACKAGES.map((p) => p.pages)
    expect(pages).toEqual([...pages].sort((a, b) => a - b))
  })
})
