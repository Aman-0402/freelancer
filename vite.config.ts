import { defineConfig, type Plugin } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { headTags, llmsTxt, noscriptHtml, pageMeta, PAGES, ROBOTS, sitemap, type PageMeta } from './src/seo'

const SEO_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/
const NOSCRIPT = /<!--noscript-->[\s\S]*?<!--\/noscript-->/
const withSeo = (html: string, meta: PageMeta, tags = headTags(meta)) =>
  html
    .replace(SEO_BLOCK, `<!--seo-->\n    ${tags}\n    <!--/seo-->`)
    .replace(NOSCRIPT, `<!--noscript-->${noscriptHtml(meta)}<!--/noscript-->`)

/**
 * Search-friendly static pages: fills the home page's head, then writes a copy of
 * index.html for every route (so /about/ etc. answer 200 with their own title, description
 * and structured data instead of the SPA 404 fallback), plus 404.html, sitemap.xml,
 * robots.txt and llms.txt.
 */
function seoPages(): Plugin {
  return {
    name: 'seo-pages',
    enforce: 'post',
    transformIndexHtml: (html) => withSeo(html, pageMeta('/')),
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') return
      const html = String(index.source)
      for (const page of PAGES) {
        if (page.path === '/') continue
        this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}/index.html`, source: withSeo(html, page) })
      }
      // Unknown paths still load the app (it shows its own not-found page), but stay out of search.
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: withSeo(html, pageMeta('/'), headTags(pageMeta('/')).replace('index, follow, max-image-preview:large', 'noindex')),
      })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(new Date().toISOString().slice(0, 10)) })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: ROBOTS })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() })
    },
  }
}

// `vite build --mode pages` builds for GitHub Pages, served from /freelancer/.
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/freelancer/' : '/',
  plugins: [react(), seoPages()],
  build: {
    // The lazy 3D chunk (three + R3F + postprocessing) is ~1 MB raw / ~260 KB gzip, within budget.
    chunkSizeWarningLimit: 1100,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
}))
