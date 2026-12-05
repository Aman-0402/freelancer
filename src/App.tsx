import { lazy, Suspense, useEffect } from 'react'
import { Route, Switch, useLocation } from 'wouter'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import Home from './pages/Home'

// Home ships in the main bundle; every other page loads when first visited.
const PAGES = {
  About: () => import('./pages/About'),
  Contact: () => import('./pages/Contact'),
  ProjectDetail: () => import('./pages/ProjectDetail'),
  Services: () => import('./pages/Services'),
  Training: () => import('./pages/Training'),
  Work: () => import('./pages/Work'),
}
const About = lazy(PAGES.About)
const Contact = lazy(PAGES.Contact)
const NotFound = lazy(() => import('./pages/NotFound'))
const ProjectDetail = lazy(PAGES.ProjectDetail)
const Services = lazy(PAGES.Services)
const Training = lazy(PAGES.Training)
const Work = lazy(PAGES.Work)

/** Once the first page has loaded and the browser is idle, fetch the other pages' code so links open instantly. Skipped on data saver. */
function usePrefetchPages() {
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (conn?.saveData) return
    const run = () => Object.values(PAGES).forEach((load) => load().catch(() => {}))
    const hasIdle = typeof window.requestIdleCallback === 'function'
    const idle = (cb: () => void) => (hasIdle ? window.requestIdleCallback(cb, { timeout: 4000 }) : setTimeout(cb, 2500))
    let handle = 0
    const start = () => {
      handle = idle(run)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      if (hasIdle) window.cancelIdleCallback(handle)
      else clearTimeout(handle)
    }
  }, [])
}
import { useReveal, useScrolledTo } from './scroll'
import { useSpotlight } from './spotlight'

export default function App() {
  const [location] = useLocation()
  const isHome = location === '/'
  // Home hides the nav over the garden and the block-letter slide; it appears with the 3rd section (#intro). Inner pages show it right away.
  const scrolled = useScrolledTo('#intro', 0.4, location)
  useReveal(location)
  useSpotlight()
  usePrefetchPages()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location])

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Nav visible={!isHome || scrolled} />
      <main id="content" className={isHome ? undefined : 'page'}>
        <Suspense fallback={<div className="page-loading" aria-hidden />}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/work" component={Work} />
            <Route path="/work/:slug">{(params) => <ProjectDetail slug={params.slug} />}</Route>
            <Route path="/services" component={Services} />
            <Route path="/training" component={Training} />
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
