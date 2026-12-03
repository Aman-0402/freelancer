import { useSyncExternalStore } from 'react'
import type { Theme } from './garden/dayCycle'

export type { Theme }

const KEY = 'theme'
const META_COLOR: Record<Theme, string> = { dark: '#0d0b1e', light: '#f6c98a' }
const listeners = new Set<() => void>()

function read(): Theme {
  try {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

let current: Theme = read()

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLOR[theme])
}

/** Call once before rendering so the page never flashes the wrong theme. */
export function initTheme() {
  apply(current)
}

export function setTheme(theme: Theme) {
  current = theme
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // Private mode or storage disabled: the choice just won't persist.
  }
  apply(theme)
  listeners.forEach((l) => l())
}

export function useTheme(): [Theme, (t: Theme) => void] {
  const theme = useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
  )
  return [theme, setTheme]
}
