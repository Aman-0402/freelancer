import { Link, useLocation } from 'wouter'
import { useTheme } from '../theme'

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Nav({ visible }: { visible: boolean }) {
  const [location] = useLocation()
  return (
    // Hidden with visibility (see .nav in CSS) so its links can't be tabbed to over the garden.
    <header className={`nav${visible ? ' is-visible' : ''}`}>
      <Link className="nav-logo" href="/" aria-label="Home">
        YN<span aria-hidden>✿</span>
      </Link>
      <div className="nav-right">
        <nav aria-label="Main">
          <ul>
            {LINKS.map((l) => {
              const active = location === l.href || location.startsWith(`${l.href}/`)
              return (
                <li key={l.href}>
                  <Link href={l.href} className={active ? 'is-active' : undefined} aria-current={active ? 'page' : undefined}>
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}

function ThemeToggle() {
  const [theme, setTheme] = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {theme === 'dark' ? (
        // Moon
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <path fill="currentColor" d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
        </svg>
      ) : (
        // Sun
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </g>
        </svg>
      )}
    </button>
  )
}
