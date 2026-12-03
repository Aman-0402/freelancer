import { PageHeader } from '../components/PageHeader'
import { usePageMeta } from '../usePageMeta'

export default function About() {
  usePageMeta('About', 'About me: a freelance creative developer building interactive websites.')
  return (
    <>
      <PageHeader eyebrow="About" title="Hi, I’m Your Name" />
      <section className="section section-narrow prose">
        <p className="reveal">
          A few sentences about you: who you are, how you work, and what kind of clients and projects you love. Keep it
          warm and specific.
        </p>
        <p className="reveal">
          A second paragraph about your background, what you’re best at, and what working with you feels like.
        </p>
        <h2 className="reveal">How I work</h2>
        <ol className="steps reveal">
          <li>
            <strong>Talk</strong> — we discuss your goals, audience and timeline.
          </li>
          <li>
            <strong>Shape</strong> — I sketch the idea and agree the scope with you.
          </li>
          <li>
            <strong>Build</strong> — regular previews so you see progress every week.
          </li>
          <li>
            <strong>Launch</strong> — deployment, handover and support.
          </li>
        </ol>
      </section>
    </>
  )
}
