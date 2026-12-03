import { Link } from 'wouter'
import { PageHeader } from '../components/PageHeader'
import { usePageMeta } from '../usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <>
      <PageHeader eyebrow="404" title="This flower hasn’t bloomed yet">
        <p>The page you’re looking for doesn’t exist.</p>
      </PageHeader>
      <section className="section section-narrow contact">
        <Link href="/" className="btn btn-primary reveal">
          Back to the garden
        </Link>
      </section>
    </>
  )
}
