import type { ReactNode } from 'react'
import { Link } from 'wouter'
import { PROFILE } from '../content/profile'
import { CopyEmail } from './CopyEmail'

/** The closing "let's talk" panel, with call and WhatsApp chips. */
export function CtaPanel({ title, text, eyebrow = 'Let’s talk' }: { title: ReactNode; text: string; eyebrow?: string }) {
  return (
    <section className="section">
      <div className="cta reveal">
        <p className="cta-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta-actions">
          <Link href="/contact" className="btn btn-primary btn-lg">
            Start a project
          </Link>
          <CopyEmail className="btn btn-ghost btn-lg" />
        </div>
        <div className="cta-direct">
          <a href={`tel:${PROFILE.phone.tel}`} className="cta-chip">
            <span aria-hidden>☎</span> {PROFILE.phone.display}
          </a>
          <a href={PROFILE.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="cta-chip cta-chip-wa">
            <span aria-hidden>●</span> WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
