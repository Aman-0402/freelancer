import { Hero } from './sections/Hero'
import { Nav } from './sections/Nav'
import { About, Contact, Services, Work } from './sections/Sections'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        <About />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} Your Name</footer>
    </>
  )
}
