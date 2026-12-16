import { EXTRA_FEES, EXTRAS, rupees } from '../content/packages'
import { PROFILE } from '../content/profile'
import { enquiry } from './Packages'

/** Services beyond the website itself, each with a starting price. */
export function Extras() {
  return (
    <section id="grow" className="section">
      <p className="eyebrow reveal">Automation and marketing</p>
      <h2 className="reveal">Grow your business</h2>
      <p className="plans-intro reveal">Add these to any website plan, or take one on its own.</p>
      <div className="plans">
        {EXTRAS.map((x) => (
          <article key={x.name} className="card plan reveal">
            <h3>{x.name}</h3>
            <p className="plan-from">from</p>
            <p className="plan-price">
              {rupees(x.from)} <small>{x.unit}</small>
            </p>
            <p className="plan-for">{x.for}</p>
            <ul>
              {x.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a
              className="btn btn-ghost"
              href={enquiry(`Hi ${PROFILE.name}, I want to know more about ${x.name.toLowerCase()}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about this →
            </a>
          </article>
        ))}
      </div>
      <p className="plans-note reveal">Final price depends on the work. {EXTRA_FEES}</p>
    </section>
  )
}
