// Placeholder content. Replace with real projects, services and bio.

const PROJECTS = [
  { title: 'Project One', tag: '3D · WebGL', blurb: 'A short line about the problem, what you built and the result.' },
  { title: 'Project Two', tag: 'Web App · React', blurb: 'A short line about the problem, what you built and the result.' },
  { title: 'Project Three', tag: 'Landing Page', blurb: 'A short line about the problem, what you built and the result.' },
]

const SERVICES = [
  { title: 'Interactive 3D websites', blurb: 'Immersive landing pages and product showcases built with three.js.' },
  { title: 'Web apps', blurb: 'Fast, accessible React apps from idea to launch.' },
  { title: 'Design to code', blurb: 'Pixel-careful builds from your Figma designs, with motion that feels right.' },
]

export function Intro() {
  return (
    <section id="intro" className="section intro">
      <p className="eyebrow reveal">Freelance · Available for new projects</p>
      <h1 className="reveal">
        Your Name
        <span>Creative Developer</span>
      </h1>
      <p className="lede reveal">I build dreamy, interactive websites with React and three.js — sites people remember.</p>
      <div className="hero-actions reveal">
        <a className="btn btn-primary" href="#work">
          See my work
        </a>
        <a className="btn btn-ghost" href="#contact">
          Get in touch
        </a>
      </div>
    </section>
  )
}

export function Work() {
  return (
    <section id="work" className="section">
      <h2 className="reveal">Selected work</h2>
      <div className="cards">
        {PROJECTS.map((p) => (
          <article key={p.title} className="card reveal">
            <div className="card-thumb" aria-hidden />
            <p className="card-tag">{p.tag}</p>
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section id="services" className="section">
      <h2 className="reveal">What I do</h2>
      <div className="cards">
        {SERVICES.map((s) => (
          <article key={s.title} className="card card-plain reveal">
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="section section-narrow">
      <h2 className="reveal">About</h2>
      <p className="reveal">
        A few sentences about you: who you are, how you work, and what kind of clients and projects you love. Keep it warm
        and specific.
      </p>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="section section-narrow contact">
      <h2 className="reveal">Let’s build something that blooms</h2>
      <p className="reveal">Have a project in mind? Tell me about it.</p>
      <a className="btn btn-primary reveal" href="mailto:hello@example.com">
        hello@example.com
      </a>
    </section>
  )
}
