import { PageHeader } from '../components/PageHeader'
import { usePageMeta } from '../usePageMeta'

// Placeholder contact details. A real form (with validation and spam protection) comes later.
const EMAIL = 'hello@example.com'

export default function Contact() {
  usePageMeta('Contact', 'Start a project: get in touch about your website or web app.')
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s build something that blooms">
        <p>Tell me about your project, timeline and budget. I usually reply within a day.</p>
      </PageHeader>
      <section className="section section-narrow contact">
        <a className="btn btn-primary reveal" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </section>
    </>
  )
}
