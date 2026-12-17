import { type CSSProperties, type PointerEvent, useEffect, useRef, useState } from 'react'
import { clock } from '../clock'
import { useOnScreen } from '../scene/useOnScreen'

/**
 * Our own video player: click to play or pause, a seek bar that swells when you reach for it
 * and shows the time under the pointer, and a mute button. Nothing but the poster loads
 * until the visitor presses play.
 */
export function VideoPlayer({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [watch, onScreen] = useOnScreen()
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [length, setLength] = useState(0)
  const [hover, setHover] = useState<number | null>(null)

  // Don't keep talking after the visitor has scrolled away.
  useEffect(() => {
    if (!onScreen) video.current?.pause()
  }, [onScreen])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) v.play().catch(() => setPlaying(false))
    else v.pause()
  }

  const seek = (seconds: number) => {
    if (video.current) video.current.currentTime = seconds
    setTime(seconds)
  }

  const point = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    setHover(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)))
  }

  const done = length ? time / length : 0

  return (
    <div ref={watch} className={`vp${playing ? ' is-playing' : ''}`}>
      <video
        ref={video}
        src={src}
        poster={poster || undefined}
        preload="none"
        playsInline
        muted={muted}
        aria-label={title}
        onClick={toggle}
        onPlay={(e) => {
          setPlaying(true)
          // One voice at a time.
          document.querySelectorAll('video').forEach((v) => v !== e.currentTarget && v.pause())
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onDurationChange={(e) => setLength(e.currentTarget.duration)}
      />
      <button type="button" className="vp-big" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
        <span className={playing ? 'vp-icon-pause' : 'vp-icon-play'} aria-hidden />
      </button>
      <div className="vp-bar">
        <button type="button" className="vp-btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
          <span className={playing ? 'vp-icon-pause' : 'vp-icon-play'} aria-hidden />
        </button>
        <div className="vp-track" onPointerMove={point} onPointerLeave={() => setHover(null)}>
          <span className="vp-fill" style={{ '--done': done } as CSSProperties} aria-hidden />
          <input
            type="range"
            min={0}
            max={length || 0}
            step={0.1}
            value={time}
            aria-label="Seek"
            aria-valuetext={`${clock(time)} of ${clock(length)}`}
            onChange={(e) => seek(Number(e.target.value))}
          />
          {hover !== null && length > 0 && (
            <span className="vp-tip" style={{ '--at': hover } as CSSProperties} aria-hidden>
              {clock(hover * length)}
            </span>
          )}
        </div>
        <span className="vp-time">
          {clock(time)} / {clock(length)}
        </span>
        <button type="button" className="vp-btn" onClick={() => setMuted(!muted)} aria-pressed={muted} aria-label="Mute">
          {muted ? '🔇' : '🔊'}
        </button>
      </div>
    </div>
  )
}
