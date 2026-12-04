import { useEffect } from 'react'
import { Route, Switch, useLocation } from 'wouter'
import { Nav } from './components/Nav'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import Services from './pages/Services'
import Training from './pages/Training'
import Work from './pages/Work'
import { PROFILE } from './content/profile'
import { useReveal, useScrolledTo } from './scroll'

export default function App() {
  const [location] = useLocation()
  const isHome = location === '/'
  // Home hides the nav over the garden and the block-letter slide; it appears with the 3rd section (#intro). Inner pages show it right away.
  const scrolled = useScrolledTo('#intro', 0.4, location)
  useReveal(location)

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
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.title} · {PROFILE.location}
      </footer>
    </>
  )
}
