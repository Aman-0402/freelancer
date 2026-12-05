import { Link } from 'wouter'
import { PROFILE } from '../content/profile'
import { NAV_LINKS } from './Nav'

export function Footer() {
  const elsewhere = [
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'LeetCode', href: PROFILE.links.leetcode },
  ].filter((l) => l.href)

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="nav-logo" href="/" aria-label="Home">
            AR<span aria-hidden>✿</span>
          </Link>
          <p>
            {PROFILE.title}.
            <br />
            {PROFILE.location}.
          </p>
          <a className="footer-mail" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <a className="footer-phone" href={`tel:${PROFILE.phone.tel}`}>
            {PROFILE.phone.display}
          </a>
        </div>
        <nav className="footer-col" aria-label="Pages">
          <h2>Pages</h2>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-col" aria-label="Elsewhere">
          <h2>Elsewhere</h2>
          <ul>
            {elsewhere.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${PROFILE.email}`}>Email</a>
            </li>
            <li>
              <a href={PROFILE.phone.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp ↗
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="footer-word" aria-hidden>
        {PROFILE.name}
      </p>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {PROFILE.name} ·{' '}
          <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="footer-handle">
            @Aman-0402
          </a>{' '}
          · Freelance developer & AI trainer, Vadodara
        </span>
        <button type="button" className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
