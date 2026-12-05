/**
 * How far the page has scrolled through a block, 0 to 1: 0 while its top is below
 * `start` (a fraction of the viewport height), 1 once its bottom has passed it.
 */
export function blockProgress(top: number, height: number, viewport: number, start = 0.6): number {
  const line = viewport * start
  if (height <= 0) return top < line ? 1 : 0
  return Math.min(1, Math.max(0, (line - top) / height))
}

/** Which steps are lit: step i lights once progress reaches its share of the line. */
export function litSteps(progress: number, count: number): number {
  if (count <= 0) return 0
  return Math.min(count, Math.floor(progress * count + 0.5))
}

/** Pick a service from a URL hash like "#ai", if it names one. */
export function serviceFromHash<T extends string>(hash: string, ids: readonly T[]): T | null {
  const id = hash.replace(/^#/, '')
  return (ids as readonly string[]).includes(id) ? (id as T) : null
}
