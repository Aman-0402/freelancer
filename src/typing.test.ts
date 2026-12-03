import { describe, expect, it } from 'vitest'
import { START, step, TIMING, type TypingState } from './typing'

const WORDS = ['ab', 'xyz']

function run(s: TypingState, n: number): TypingState {
  for (let i = 0; i < n; i++) s = step(s, WORDS)[0]
  return s
}

describe('typing step', () => {
  it('types one letter at a time, then holds', () => {
    const [a, d1] = step(START, WORDS)
    expect(a).toEqual({ word: 0, len: 1, phase: 'typing' })
    expect(d1).toBe(TIMING.type)
    const [b, d2] = step(a, WORDS)
    expect(b).toEqual({ word: 0, len: 2, phase: 'hold' })
    expect(d2).toBe(TIMING.hold)
  })

  it('erases back to empty, pauses, then starts the next word', () => {
    const held = run(START, 2)
    const erased = run(held, 3) // hold → erasing, 2 → 1, 1 → 0
    expect(erased).toEqual({ word: 0, len: 0, phase: 'pause' })
    expect(step(erased, WORDS)[0]).toEqual({ word: 1, len: 0, phase: 'typing' })
  })

  it('wraps around to the first word', () => {
    // word 0: 2 types + hold + 2 erases + pause = 6 steps; word 1: 3 + 1 + 3 + 1 = 8
    expect(run(START, 14)).toEqual(START)
  })
})
