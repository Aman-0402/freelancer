import { useEffect } from 'react'
import { useLocation } from 'wouter'
import { canonical, pageMeta, PAGES } from './seo'

function setTag(selector: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

const meta = (key: 'name' | 'property', id: string) => () => {
  const m = document.createElement('meta')
  m.setAttribute(key, id)
  return m
}

/**
 * Keeps the title, description, canonical link and share tags in step with the page
 * while navigating. Known routes use the copy in seo.ts; the arguments cover the rest
 * (the not-found page).
 */
export function usePageMeta(title?: string, description?: string) {
  const [path] = useLocation()
  useEffect(() => {
    const known = PAGES.some((p) => p.path === (path.replace(/\/+$/, '') || '/'))
    const m = pageMeta(path)
    const t = known ? m.title : title ? `${title} · Aman Raj (Aman-0402)` : m.title
    const d = known ? m.description : (description ?? m.description)
    document.title = t
    setTag('meta[name="description"]', 'content', d, meta('name', 'description'))
    setTag('meta[property="og:title"]', 'content', t, meta('property', 'og:title'))
    setTag('meta[property="og:description"]', 'content', d, meta('property', 'og:description'))
    setTag('meta[property="og:url"]', 'content', canonical(m.path), meta('property', 'og:url'))
    setTag('link[rel="canonical"]', 'href', canonical(m.path), () => {
      const l = document.createElement('link')
      l.rel = 'canonical'
      return l
    })
  }, [path, title, description])
}
