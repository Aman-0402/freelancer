import { useEffect } from 'react'
import { Link } from 'wouter'
import { EVERY_PLAN, PACKAGE_ADDONS, PACKAGES, rupees } from '../content/packages'
import { PROFILE } from '../content/profile'

export const enquiry = (text: string) => `${PROFILE.phone.whatsapp}?text=${encodeURIComponent(text)}`

/** Website price plans. Each button opens WhatsApp with the plan already written. */
export function Packages() {
  // /services#packages: the page loads lazily, so the browser can't jump there by itself.
  useEffect(() => {
    if (window.location.hash !== '#packages') return
    const id = requestAnimationFrame(() => document.getElementById('packages')?.scrollIntoView())
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section id="packages" className="section">
      <p className="eyebrow reveal">Website packages</p>
      <h2 className="reveal">Pick a plan, get a website</h2>
      <p className="plans-intro reveal">Frontend websites on free hosting, so there is no server or domain bill.</p>
      <div className="plans">
        {PACKAGES.map((p) => (
          <article key={p.name} className={`card plan reveal${p.best ? ' is-best' : ''}`}>
            {p.best && <p className="plan-badge">Best value</p>}
            <h3>{p.name}</h3>
            <p className="plan-price">{rupees(p.price)}</p>
            <p className="plan-for">{p.for}</p>
            <p className="plan-pages">
              <strong>Up to {p.pages} pages</strong>
              <span>{p.pageList}</span>
            </p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="plan-terms">
              {p.days} days · {p.revisions} {p.revisions === 1 ? 'revision' : 'revisions'} · {p.support} days free support
            </p>
            <a
              className={`btn ${p.best ? 'btn-primary' : 'btn-ghost'}`}
              href={enquiry(`Hi ${PROFILE.name}, I am interested in the ${p.name} website package (${rupees(p.price)}).`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Choose {p.name} →
            </a>
          </article>
        ))}
      </div>
      <div className="card plans-every reveal">
        <h3>Every plan includes</h3>
        <ul>
          {EVERY_PLAN.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
      <p className="plans-note reveal">
        Not included, quoted separately: {PACKAGE_ADDONS}. <Link href="/work">See demo websites →</Link>
      </p>
    </section>
  )
}
