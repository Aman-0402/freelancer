export interface Stat {
  prefix: string
  n: number
  suffix: string
  /** Digits after the decimal point, kept while counting ("4.8" → 1). */
  decimals: number
}

/** "2000+" → { prefix: '', n: 2000, suffix: '+', decimals: 0 }. Null if the text has no number. */
export function parseStat(value: string): Stat | null {
  const m = /^(\D*)(\d+(?:\.(\d+))?)(.*)$/.exec(value)
  return m ? { prefix: m[1], n: Number(m[2]), suffix: m[4], decimals: m[3]?.length ?? 0 } : null
}

/** Text of a count-up at progress t (0..1), eased out so it slows near the end. */
export function countFrame(stat: Stat, t: number): string {
  const p = Math.min(1, Math.max(0, t))
  const eased = 1 - Math.pow(1 - p, 4)
  return `${stat.prefix}${(stat.n * eased).toFixed(stat.decimals)}${stat.suffix}`
}
