import { describe, expect, it } from 'vitest'
import { reelPosition } from './reel'

describe('reelPosition', () => {
  it('rests on the first word at the start and the last word at the end', () => {
    expect(reelPosition(0, 3)).toEqual({ pos: 0, landed: 0 })
    const end = reelPosition(1, 3)
    expect(end.landed).toBe(2)
    expect(end.pos).toBeCloseTo(8) // slot 2 * (3 + 1)
  })

  it('holds still at the start of each move', () => {
    expect(reelPosition(0.05, 3).pos).toBe(0)
    expect(reelPosition(0.55, 3).pos).toBeCloseTo(4) // word 1 at slot 4
  })

  it('lands on the matching word: slot index mod n equals the landed word', () => {
    for (const p of [0, 0.5, 1]) {
      const { pos, landed } = reelPosition(p, 3)
      expect(Math.round(pos) % 3).toBe(landed)
    }
  })

  it('spins through more than one full loop between words', () => {
    // Mid-move position is well past the next slot.
    expect(reelPosition(0.25, 3).pos).toBeGreaterThan(1)
  })
})
