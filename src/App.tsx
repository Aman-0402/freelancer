import { lazy, Suspense, useEffect } from 'react'
import { Route, Switch, useLocation } from 'wouter'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import Home from './pages/Home'

// Home ships in the main bundle; every other page loads when first visited.
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Services = lazy(() => import('./pages/Services'))
const Training = lazy(() => import('./pages/Training'))
const Work = lazy(() => import('./pages/Work'))
import { useReveal, useScrolledTo } from './scroll'
import { useSpotlight } from './spotlight'

export default function App() {
  const [location] = useLocation()
  const isHome = location === '/'
  // Home hides the nav over the garden and the block-letter slide; it appears with the 3rd section (#intro). Inner pages show it right away.
  const scrolled = useScrolledTo('#intro', 0.4, location)
  useReveal(location)
  useSpotlight()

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
