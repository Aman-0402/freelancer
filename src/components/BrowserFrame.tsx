import type { ReactNode } from 'react'

/** "https://www.certibyt.com/x" → "certibyt.com". */
export function domainOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

/** A minimal browser window: traffic-light dots, a URL pill, and the page inside. */
export function BrowserFrame({ url, children, className = '' }: { url?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden>
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">
          {url && (
            <svg viewBox="0 0 16 16" width="11" height="11">
              <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2h.5A1 1 0 0 1 13 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h.5Zm1.5 0h4V5a2 2 0 0 0-4 0v2Z" fill="currentColor" />
            </svg>
          )}
          {url ? domainOf(url) : 'in development'}
        </span>
      </div>
      <div className="browser-view">{children}</div>
    </div>
  )
}
