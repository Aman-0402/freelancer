/** Scroll-tour timeline: how far the section has been scrolled maps to what the frame does. */

/** Share of the tour spent swinging the tilted frame flat. */
export const ENTER = 0.16
/** Share at the end where the page rests at its bottom before the section scrolls away. */
export const HOLD = 0.08

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * Progress through a tall section, 0 when its top reaches the top of the viewport
 * and 1 when its bottom reaches the bottom.
 */
export function sectionProgress(top: number, height: number, viewport: number): number {
  const travel = height - viewport
  return travel <= 0 ? 0 : clamp01(-top / travel)
}

export interface TourFrame {
  /** 0 = tilted back and small, 1 = flat and full size. */
  enter: number
  /** 0 = page top in view, 1 = page bottom in view. */
  scroll: number
}

export function tourFrame(p: number): TourFrame {
  const enter = easeOut(clamp01(p / ENTER))
  const scroll = clamp01((p - ENTER) / (1 - ENTER - HOLD))
  return { enter, scroll }
}

/** Which highlight is showing while the page scrolls (-1 before the first). */
export function activeCallout(scroll: number, count: number): number {
  if (count === 0 || scroll <= 0) return -1
  return Math.min(count - 1, Math.floor(scroll * count))
}
