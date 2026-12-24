import { describe, expect, it } from 'vitest'
import { PROJECTS } from './content/projects'
import { canonical, headTags, jsonLd, llmsTxt, pageMeta, PAGES, sitemap } from './seo'

describe('seo', () => {
  it('has a page for every route and project', () => {
    for (const p of ['/', '/work', '/services', '/training', '/about', '/contact']) expect(PAGES.some((x) => x.path === p)).toBe(true)
    for (const p of PROJECTS) expect(pageMeta(`/work/${p.slug}`).title).toContain(p.title)
  })
  it('keeps titles and descriptions a sensible length, and unique', () => {
    for (const p of PAGES) {
      expect(p.title.length, p.path).toBeLessThanOrEqual(90)
      expect(p.description.length, p.path).toBeGreaterThan(70)
    }
    expect(new Set(PAGES.map((p) => p.title)).size).toBe(PAGES.length)
  })
  it('names the handle people search for', () => {
    expect(pageMeta('/').title).toContain('Aman-0402')
    const graph = (jsonLd(pageMeta('/')) as { '@graph': { alternateName?: string[] }[] })['@graph']
    expect(graph.some((n) => n.alternateName?.includes('aman0402'))).toBe(true)
  })
  it('uses trailing-slash canonicals that match the static files', () => {
    expect(canonical('/')).toBe('https://aman-0402.github.io/freelancer/')
    expect(canonical('/about')).toBe('https://aman-0402.github.io/freelancer/about/')
  })
  it('escapes text in tags and keeps JSON-LD safe inside a script', () => {
    const tags = headTags({ path: '/x', title: 'A "b" <c>', description: 'd' })
    expect(tags).toContain('A &quot;b&quot; &lt;c&gt;')
    expect(tags).not.toMatch(/<script[^>]*>[^]*<\/(?!script)/)
  })
  it('lists every page in the sitemap and llms.txt', () => {
    const xml = sitemap('2026-12-05')
    for (const p of PAGES.filter((x) => !x.noindex)) expect(xml).toContain(canonical(p.path))
    expect(xml).not.toContain('/start/')
    expect(headTags(pageMeta('/work/nikhaar/start'))).toContain('noindex')
    expect(llmsTxt()).toContain('Aman-0402')
  })
})
