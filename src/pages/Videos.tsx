import { Link } from 'wouter'
import { enquiry } from '../components/Packages'
import { SplitTitle } from '../components/SplitTitle'
import { VideoPlayer } from '../components/VideoPlayer'
import { PROFILE } from '../content/profile'
import { VIDEOS, WHY } from '../content/video'
import { usePageMeta } from '../usePageMeta'

/** Every client-type video side by side, each with its own points and a way to ask for that website. */
export default function Videos() {
  usePageMeta('Videos', `${WHY.heading}: short videos for different businesses, by ${PROFILE.name}.`)
  return (
    <div className="work-page">
      <header className="work-hero videos-hero">
        <div className="page-header-stars" aria-hidden />
        <div className="work-hero-aurora" aria-hidden />
        <div className="work-hero-inner">
          <SplitTitle
            title="Why a"
            className="work-title"
            sheen={false}
            label="Why a website?"
            after={
              <>
                {' '}
                <span className="work-title-accent" aria-hidden>
                  website?
                </span>
              </>
            }
          />
          <p className="svc-hero-sub">Short videos for your kind of business.</p>
        </div>
      </header>

      <section className="section">
        {VIDEOS.length === 0 && (
          <div className="card videos-soon">
            <h2>Coming soon</h2>
            <p>Short videos for shops, clinics, restaurants and more are on the way.</p>
            <a
              className="btn btn-primary btn-lg"
              href={enquiry(`Hi ${PROFILE.name}, tell me how a website can help my business.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask me on WhatsApp →
            </a>
          </div>
        )}
        <div className="videos-grid">
          {VIDEOS.map((v) => (
            <article key={v.src} className="video-card">
              <h2>{v.label}</h2>
              <VideoPlayer src={v.src} poster={v.poster} title={`${WHY.heading}: ${v.label}`} />
              <ul>
                {(v.points ?? WHY.points).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a
                className="btn btn-ghost"
                href={enquiry(`Hi ${PROFILE.name}, I watched your video for ${v.label.toLowerCase()} and want a website.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                I want this website →
              </a>
            </article>
          ))}
        </div>
        <p className="videos-plans">
          <Link href="/services#packages" className="text-link">
            {WHY.cta} →
          </Link>
        </p>
      </section>
    </div>
  )
}
