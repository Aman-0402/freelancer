export type Tier = 'high' | 'medium' | 'low'

export interface DeviceInfo {
  width: number
  cores: number
  touch: boolean
}

export interface TierConfig {
  flowers: number
  butterflies: number
  pollen: number
  grass: number
  dof: boolean
  vignette: boolean
  maxDpr: number
}

export const TIERS: Record<Tier, TierConfig> = {
  high: { flowers: 600, butterflies: 12, pollen: 400, grass: 9000, dof: true, vignette: true, maxDpr: 2 },
  medium: { flowers: 300, butterflies: 8, pollen: 200, grass: 4500, dof: false, vignette: true, maxDpr: 1.5 },
  low: { flowers: 120, butterflies: 5, pollen: 80, grass: 1800, dof: false, vignette: false, maxDpr: 1 },
}

const ORDER: Tier[] = ['high', 'medium', 'low']

export function detectTier({ width, cores, touch }: DeviceInfo): Tier {
  if (width < 768) return 'low'
  if (touch) return 'medium'
  if (width >= 1440 && cores >= 6) return 'high'
  return 'medium'
}

export function stepDown(tier: Tier): Tier {
  return ORDER[Math.min(ORDER.indexOf(tier) + 1, ORDER.length - 1)]
}

export function configFor(tier: Tier, reducedMotion: boolean): TierConfig {
  const base = TIERS[tier]
  if (!reducedMotion) return base
  return { ...base, butterflies: Math.ceil(base.butterflies / 2) }
}

/** Reads the current browser's device info. Browser-only. */
export function readDeviceInfo(): DeviceInfo {
  return {
    width: window.innerWidth,
    cores: navigator.hardwareConcurrency || 4,
    touch: window.matchMedia('(pointer: coarse)').matches,
  }
}
