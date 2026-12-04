export interface Stat {
  prefix: string
  n: number
  suffix: string
}

/** "2000+" → { prefix: '', n: 2000, suffix: '+' }. Null if the text has no number. */
export function parseStat(value: string): Stat | null {
  const m = /^(\D*)(\d+)(.*)$/.exec(value)
  return m ? { prefix: m[1], n: Number(m[2]), suffix: m[3] } : null
}

/** Text of a count-up at progress t (0..1), eased out so it slows near the end. */
export function countFrame(stat: Stat, t: number): string {
  const p = Math.min(1, Math.max(0, t))
  const eased = 1 - Math.pow(1 - p, 4)
  return `${stat.prefix}${Math.round(stat.n * eased)}${stat.suffix}`
}
