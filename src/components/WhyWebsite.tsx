import { VIDEO, WHY } from '../content/video'
import { VideoPlayer } from './VideoPlayer'

/** The explainer video beside its main points, above the price plans. */
export function WhyWebsite() {
  // Visitors never see an empty player; the dev server shows where it will go.
  if (!VIDEO.src && !import.meta.env.DEV) return null
  return (
    <section id="why" className="section why">
      <div className="why-video reveal">
        {VIDEO.src ? (
          <VideoPlayer src={VIDEO.src} poster={VIDEO.poster} title={WHY.heading} />
        ) : (
          <div className="vp why-empty">Video goes here. Set it in src/content/video.ts</div>
        )}
      </div>
      <div className="why-copy">
        <p className="eyebrow reveal">{WHY.eyebrow}</p>
        <h2 className="reveal">{WHY.heading}</h2>
        <ul>
          {WHY.points.map((point) => (
            <li key={point} className="reveal">
              {point}
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn btn-primary btn-lg reveal"
          onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
        >
          {WHY.cta} ↓
        </button>
      </div>
    </section>
  )
}
