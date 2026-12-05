import { defineConfig, type Plugin } from 'vitest/config'
import type { Rollup } from 'vite'
import react from '@vitejs/plugin-react'
import { headTags, llmsTxt, noscriptHtml, pageMeta, PAGES, ROBOTS, sitemap, type PageMeta } from './src/seo'

// Static site, no third-party scripts: everything comes from this origin. Styles allow inline
// because components set CSS variables through style props.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  'upgrade-insecure-requests',
].join('; ')

const SEO_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/
const NOSCRIPT = /<!--noscript-->[\s\S]*?<!--\/noscript-->/
const withSeo = (html: string, meta: PageMeta, tags = headTags(meta)) =>
  html
    .replace(SEO_BLOCK, `<!--seo-->\n    ${tags}\n    <!--/seo-->`)
    .replace(NOSCRIPT, `<!--noscript-->${noscriptHtml(meta)}<!--/noscript-->`)

// The lazily loaded module each route needs first: its page, or for Home (already in the
// main bundle) the 3D garden that fills its first screen.
const ROUTE_MODULE = (path: string) =>
  path.startsWith('/work/')
    ? '/pages/ProjectDetail.tsx'
    : (
        {
          '/': '/garden/GardenCanvas.tsx',
          '/about': '/pages/About.tsx',
          '/work': '/pages/Work.tsx',
          '/services': '/pages/Services.tsx',
          '/training': '/pages/Training.tsx',
          '/contact': '/pages/Contact.tsx',
        } as Record<string, string>
      )[path]

// Fonts the first screen paints with; preloading them saves a round trip.
const FONT_PRELOADS = [/fraunces-latin-600-normal-.*\.woff2$/, /fraunces-latin-400-normal-.*\.woff2$/, /inter-latin-400-normal-.*\.woff2$/]

/** <link> tags that start downloading a route's page code and the main fonts with the HTML. */
function preloadTags(bundle: Rollup.OutputBundle, base: string, path: string): string {
  const files = Object.keys(bundle)
  const tags = FONT_PRELOADS.flatMap((re) => {
    const f = files.find((name) => re.test(name))
    return f ? [`<link rel="preload" href="${base}${f}" as="font" type="font/woff2" crossorigin />`] : []
  })
  const mod = ROUTE_MODULE(path)
  const chunk = mod && Object.values(bundle).find((c) => c.type === 'chunk' && c.facadeModuleId?.replaceAll('\\', '/').endsWith(mod))
  if (chunk && chunk.type === 'chunk') {
    for (const f of [chunk.fileName, ...chunk.imports]) tags.push(`<link rel="modulepreload" href="${base}${f}" />`)
  }
  return tags.join('\n    ')
}

/**
 * Search-friendly static pages: fills the home page's head, then writes a copy of
 * index.html for every route (so /about/ etc. answer 200 with their own title, description
 * and structured data instead of the SPA 404 fallback), plus 404.html, sitemap.xml,
 * robots.txt and llms.txt.
 */
function seoPages(): Plugin {
  let base = '/'
  return {
    name: 'seo-pages',
    enforce: 'post',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: (html, ctx) => {
      const out = withSeo(html, pageMeta('/'))
      // Only in the build: the dev server injects inline scripts this policy would block.
      return ctx.server ? out : out.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`)
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') return
      const html = String(index.source)
      const withPreloads = (doc: string, path: string) => doc.replace('</head>', `  ${preloadTags(bundle, base, path)}\n  </head>`)
      index.source = withPreloads(html, '/')
      for (const page of PAGES) {
        if (page.path === '/') continue
        this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}/index.html`, source: withPreloads(withSeo(html, page), page.path) })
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
