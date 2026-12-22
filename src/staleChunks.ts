/**
 * After a deploy the page's script names change. A visitor whose browser still holds the old
 * HTML asks for chunks that no longer exist (404), and the page stays blank until a manual reload.
 * Reload once, automatically, when that happens. A guard stops a loop if the network is really down.
 */
const KEY = 'stale-reload'
const WINDOW_MS = 60_000

const looksStale = (message: string) => /dynamically imported module|Importing a module script failed|Unable to preload CSS/i.test(message)

function reloadOnce() {
  try {
    const last = Number(sessionStorage.getItem(KEY) ?? 0)
    if (Date.now() - last < WINDOW_MS) return
    sessionStorage.setItem(KEY, String(Date.now()))
  } catch {
    return // private mode: no guard possible, so do not risk a loop
  }
  location.reload()
}

export function reloadWhenChunksAreStale() {
  // Vite fires this when a lazy chunk or its stylesheet fails to load.
  addEventListener('vite:preloadError', (e) => {
    e.preventDefault()
    reloadOnce()
  })
  addEventListener('unhandledrejection', (e) => {
    const reason = e.reason as { message?: string } | string | undefined
    if (looksStale(typeof reason === 'string' ? reason : (reason?.message ?? ''))) reloadOnce()
  })
}
