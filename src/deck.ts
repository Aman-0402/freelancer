/** A slide's scroll range: `start` is where its top meets the top of the view, `end` where its bottom meets the bottom (same as start when it fits). */
export interface SlideRange {
  start: number
  end: number
}

const EDGE = 4

/**
 * Where one scroll step should take the page, or null to let the browser scroll
 * normally (inside a tall slide, or outside the deck).
 */
export function deckTarget(y: number, down: boolean, slides: SlideRange[], view: number): number | null {
  if (!slides.length) return null
  const first = slides[0].start
  const last = slides[slides.length - 1].end
  const points = [...new Set(slides.flatMap((s) => [s.start, s.end]))].sort((a, b) => a - b)
  if (down) {
    // Above the deck: only pull in when the first slide is already on screen.
    if (y < first - EDGE) return y >= first - view - EDGE ? first : null
    if (y >= last - EDGE) return null
    if (slides.some((s) => y >= s.start - EDGE && y < s.end - EDGE)) return null
    return points.find((p) => p > y + EDGE) ?? null
  }
  if (y <= first + EDGE) return null
  if (y > last + EDGE) return y <= last + view + EDGE ? last : null
  if (slides.some((s) => y > s.start + EDGE && y <= s.end + EDGE)) return null
  return [...points].reverse().find((p) => p < y - EDGE) ?? null
}

/** 0 while the next slide is below the view, 1 once it fully covers this one. */
export function coverProgress(nextTop: number, view: number): number {
  return Math.min(1, Math.max(0, 1 - nextTop / view))
}
