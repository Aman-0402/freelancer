/** Typewriter state machine: type a word, hold it, erase it, pause, next word. */

export type Phase = 'typing' | 'hold' | 'erasing' | 'pause'

export interface TypingState {
  word: number
  len: number
  phase: Phase
}

export const TIMING = {
  type: 90,
  hold: 1900,
  erase: 45,
  /** Long enough for the last erased letters' spark-out animation to finish. */
  pause: 650,
}

export const START: TypingState = { word: 0, len: 0, phase: 'typing' }

/** Advance one step. Returns the next state and how long to wait before the step after it. */
export function step(s: TypingState, words: readonly string[]): [TypingState, number] {
  const length = words[s.word].length
  switch (s.phase) {
    case 'typing': {
      const len = Math.min(s.len + 1, length)
      return len >= length ? [{ ...s, len, phase: 'hold' }, TIMING.hold] : [{ ...s, len }, TIMING.type]
    }
    case 'hold':
      return [{ ...s, phase: 'erasing' }, TIMING.erase]
    case 'erasing': {
      const len = Math.max(s.len - 1, 0)
      return len === 0 ? [{ ...s, len, phase: 'pause' }, TIMING.pause] : [{ ...s, len }, TIMING.erase]
    }
    case 'pause':
      return [{ word: (s.word + 1) % words.length, len: 0, phase: 'typing' }, TIMING.type]
  }
}
