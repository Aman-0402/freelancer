import { useEffect } from 'react'

const SITE = 'Aman Raj — Full-Stack Developer & AI Trainer'
const DEFAULT_DESCRIPTION =
  'Aman Raj builds SaaS products, websites and AI features, and trains developers in full stack, Generative AI and cloud.'

/** Sets the document title and meta description for the current page. */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : SITE
    document.querySelector('meta[name="description"]')?.setAttribute('content', description ?? DEFAULT_DESCRIPTION)
  }, [title, description])
}
