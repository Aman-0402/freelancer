import { describe, expect, it } from 'vitest'
import { blockProgress, litSteps, serviceFromHash } from './timeline'

describe('blockProgress', () => {
  it('is 0 before the block reaches the line and 1 after it passes', () => {
    expect(blockProgress(900, 400, 1000)).toBe(0)
    expect(blockProgress(-500, 400, 1000)).toBe(1)
  })
  it('is halfway when the line is in the middle of the block', () => {
    expect(blockProgress(400, 400, 1000)).toBeCloseTo(0.5)
  })
})

describe('litSteps', () => {
  it('lights none at the start and all at the end', () => {
    expect(litSteps(0, 4)).toBe(0)
    expect(litSteps(1, 4)).toBe(4)
  })
  it('lights steps in turn', () => {
    expect(litSteps(0.15, 4)).toBe(1)
    expect(litSteps(0.5, 4)).toBe(2)
  })
})

describe('serviceFromHash', () => {
  const ids = ['saas', 'web', 'ai'] as const
  it('reads a known id', () => expect(serviceFromHash('#ai', ids)).toBe('ai'))
  it('ignores anything else', () => {
    expect(serviceFromHash('#nope', ids)).toBeNull()
    expect(serviceFromHash('', ids)).toBeNull()
  })
})
