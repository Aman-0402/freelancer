/**
 * Slot-machine reel driven by scroll progress.
 *
 * The strip repeats the n words. Landing on word k sits at slot k * (n + 1), so each
 * move between neighbouring words spins one full loop plus one slot. Each move holds
 * still at both ends (HOLD of its share of the scroll) and spins in between with an
 * ease-in/out, then a small overshoot as it lands.
 */

const HOLD = 0.22

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/** Ease that overshoots slightly past 1 before settling: the reel "clunks" into place. */
function easeLand(t: number): number {
  const base = easeInOutCubic(t)
  return base + Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.8) / 0.2))) * 0.08
}

/** Reel slot offset (fractional) and the word index nearest to rest, for progress p in [0, 1]. */
export function reelPosition(p: number, n: number): { pos: number; landed: number } {
  const moves = n - 1
  if (moves <= 0) return { pos: 0, landed: 0 }
  const q = Math.min(1, Math.max(0, p)) * moves
  const k = Math.min(Math.floor(q), moves - 1)
  const f = q - k
  const m = Math.min(1, Math.max(0, (f - HOLD) / (1 - 2 * HOLD)))
  const pos = (k + easeLand(m)) * (n + 1)
  return { pos, landed: m < 0.5 ? k : k + 1 }
}
