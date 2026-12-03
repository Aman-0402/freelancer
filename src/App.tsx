import { useReveal, useScrolledPast } from './scroll'
import { Hero } from './sections/Hero'
import { Nav } from './sections/Nav'
import { About, Contact, Intro, Services, Work } from './sections/Sections'

export default function App() {
  // The nav stays hidden over the garden and slides in once the visitor scrolls.
  const navVisible = useScrolledPast(0.35)
  useReveal()

  return (
    <>
      <a className="skip-link" href="#intro">
        Skip to content
      </a>
      <Nav visible={navVisible} />
      <main>
        <Hero />
        <Intro />
        <Work />
        <Services />
        <About />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} Your Name</footer>
    </>
  )
}
