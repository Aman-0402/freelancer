import { useEffect, useRef, useState } from 'react'
import type { Project } from '../content/projects'
import { activeCallout, sectionProgress, tourFrame } from '../tour'
import { BrowserFrame, domainOf } from './BrowserFrame'

const POSITIONS = ['lt', 'rt', 'lb', 'rt'] as const

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Scroll-driven tour of a project's full-page capture. The section is pinned while it
 * scrolls: the browser frame swings up flat from a 3D tilt, then the whole page glides
 * through it top to bottom while the highlights pop out beside it, and a phone (when
 * there is a mobile capture) scrolls along in front.
 */
export function ScrollTour({ project }: { project: Project }) {
  const section = useRef<HTMLElement>(null)
  const tilt = useRef<HTMLDivElement>(null)
  const view = useRef<HTMLDivElement>(null)
  const shot = useRef<HTMLImageElement>(null)
  const phoneView = useRef<HTMLDivElement>(null)
  const phoneShot = useRef<HTMLImageElement>(null)
  const rail = useRef<HTMLSpanElement>(null)
  const percent = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(-1)
  const [screens, setScreens] = useState(3)
  const [reduced] = useState(prefersReducedMotion)

  const desktop = project.preview?.desktop
  const mobile = project.preview?.mobile
  const highlights = project.highlights.slice(0, 4)

  useEffect(() => {
    if (reduced || !desktop) return
    let raf = 0
    let last = -1

    const update = () => {
      raf = 0
      const el = section.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const p = sectionProgress(rect.top, rect.height, window.innerHeight)
      const { enter, scroll } = tourFrame(p)
      const sway = Math.sin(scroll * Math.PI)

      if (tilt.current) {
        tilt.current.style.transform =
          `translateY(${(1 - enter) * 14}vh) rotateX(${(1 - enter) * 34}deg) ` +
          `rotateY(${sway * -7}deg) scale(${0.7 + 0.3 * enter})`
        tilt.current.style.opacity = String(0.35 + 0.65 * enter)
      }
      // Glide each capture by the part of it that does not fit in its window.
      const glide = (win: HTMLElement | null, img: HTMLImageElement | null) => {
        if (!win || !img) return
        const extra = Math.max(0, img.offsetHeight - win.clientHeight)
        img.style.transform = `translate3d(0, ${-scroll * extra}px, 0)`
      }
      glide(view.current, shot.current)
      glide(phoneView.current, phoneShot.current)
      if (rail.current) rail.current.style.transform = `scaleY(${scroll})`
      if (percent.current) percent.current.textContent = `${Math.round(scroll * 100)}%`

      const a = activeCallout(scroll, highlights.length)
      if (a !== last) {
        last = a
        setActive(a)
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reduced, desktop, highlights.length])

  // Longer pages get a longer tour, so they don't race past.
  const measure = () => {
    const img = shot.current
    const win = view.current
    if (!img || !win || !win.clientHeight) return
    setScreens(img.offsetHeight / win.clientHeight)
    window.dispatchEvent(new Event('resize'))
  }

  if (reduced || !desktop) return null

  const length = Math.min(7, Math.max(2.6, 1.6 + screens * 0.45))

  return (
    <section
      id="tour"
      ref={section}
      className="tour"
      style={{ height: `${length * 100}vh` }}
      aria-label={`Scroll tour of the ${project.title} website`}
    >
      <div className="tour-sticky">
        <p className="tour-label">
          <span>Full-page tour · {project.live ? domainOf(project.live) : project.title}</span>
          <span className="tour-percent" ref={percent} aria-hidden>
            0%
          </span>
        </p>

        <div className="tour-stage">
          <div className="tour-tilt" ref={tilt}>
            <BrowserFrame url={project.live} className="tour-frame">
              <div className="tour-view" ref={view}>
                <img ref={shot} src={desktop} alt={`${project.title} home page, top to bottom`} onLoad={measure} decoding="async" />
              </div>
            </BrowserFrame>

            <span className="tour-rail" aria-hidden>
              <span ref={rail} />
            </span>

            {mobile && (
              <div className="tour-phone" aria-hidden>
                <div className="tour-phone-view" ref={phoneView}>
                  <img ref={phoneShot} src={mobile} alt="" loading="lazy" decoding="async" />
                </div>
              </div>
            )}

            <ol className="tour-callouts">
              {highlights.map((h, i) => (
                <li key={h} className={`tour-callout is-${POSITIONS[i % POSITIONS.length]}${i === active ? ' is-on' : ''}`}>
                  <span className="tour-callout-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>{h}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="tour-hint" aria-hidden>
          Keep scrolling ↓
        </p>
      </div>
    </section>
  )
}
