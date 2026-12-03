export const CYCLE_SECONDS = 180

export interface DayState {
  skyTop: string
  skyBottom: string
  fog: string
  light: string
  lightIntensity: number
  bloom: number
}

interface Key {
  skyTop: [number, number, number]
  skyBottom: [number, number, number]
  fog: [number, number, number]
  light: [number, number, number]
  lightIntensity: number
  bloom: number
}

const GOLDEN: Key = {
  skyTop: [0x5f, 0x9f, 0xe8],
  skyBottom: [0xff, 0xcf, 0x8a],
  fog: [0xf6, 0xd6, 0xa8],
  light: [0xff, 0xd8, 0x9a],
  lightIntensity: 2.4,
  bloom: 0.7,
}

const DUSK: Key = {
  skyTop: [0x3b, 0x3a, 0x78],
  skyBottom: [0xf2, 0x8e, 0x9c],
  fog: [0xc9, 0x8a, 0xa6],
  light: [0xff, 0x9e, 0x8a],
  lightIntensity: 1.1,
  bloom: 1.25,
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function hex([r, g, b]: [number, number, number]): string {
  return '#' + [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')
}

function mix(a: [number, number, number], b: [number, number, number], t: number): string {
  return hex([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)])
}

/** t in seconds. 0 = golden hour, CYCLE_SECONDS / 2 = dusk, loops. */
export function sampleDayCycle(t: number): DayState {
  const phase = (((t % CYCLE_SECONDS) + CYCLE_SECONDS) % CYCLE_SECONDS) / CYCLE_SECONDS
  // 0 at golden hour, 1 at dusk, smooth both ways.
  const k = (1 - Math.cos(phase * Math.PI * 2)) / 2
  return {
    skyTop: mix(GOLDEN.skyTop, DUSK.skyTop, k),
    skyBottom: mix(GOLDEN.skyBottom, DUSK.skyBottom, k),
    fog: mix(GOLDEN.fog, DUSK.fog, k),
    light: mix(GOLDEN.light, DUSK.light, k),
    lightIntensity: lerp(GOLDEN.lightIntensity, DUSK.lightIntensity, k),
    bloom: lerp(GOLDEN.bloom, DUSK.bloom, k),
  }
}
