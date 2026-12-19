import { useEffect, useRef, useState } from 'react'

import meeting from '../assets/events/roscon-meeting.jpg'
import selfie from '../assets/events/roscon-selfie.jpg'
import agibot from '../assets/events/roscon-agibot.jpg'
import cobot from '../assets/events/roscon-tm-cobot.mp4'
import cobotPoster from '../assets/events/roscon-tm-cobot-poster.jpg'
import quadruped from '../assets/events/roscon-wheeled-quadruped.mp4'
import quadrupedPoster from '../assets/events/roscon-wheeled-quadruped-poster.jpg'
import humanoid from '../assets/events/roscon-humanoid-demo.mp4'
import humanoidPoster from '../assets/events/roscon-humanoid-demo-poster.jpg'

// Each event: who/what/when, my role, and a gallery of photos and short clips.
// shape: 'wide' (landscape, spans two columns) or 'tall' (portrait).
export const events = [
  {
    id: 'roscon-tr-2026',
    name: 'ROSCon Türkiye 2026',
    role: 'Speaker',
    date: '2026',
    talk: 'Sim-to-Real: Indoor AMR and Vision-Based Object Detection',
    summary:
      'Presented how my indoor delivery robot went from simulation to real hardware, covering ' +
      'autonomous navigation and vision-based object detection. Between sessions I met people ' +
      'from the ROS community and saw the robots on the expo floor in action.',
    media: [
      { type: 'image', src: agibot, shape: 'wide', caption: 'Next to an AgiBot humanoid in the expo area' },
      { type: 'image', src: selfie, shape: 'wide', caption: 'With a fellow attendee before the talks' },
      { type: 'image', src: meeting, shape: 'tall', caption: 'Meeting attendees between sessions' },
      { type: 'video', src: humanoid, poster: humanoidPoster, shape: 'tall', caption: 'Humanoid robot walking demo' },
      { type: 'video', src: cobot, poster: cobotPoster, shape: 'tall', caption: 'Techman collaborative arm on an Omron cart' },
      { type: 'video', src: quadruped, poster: quadrupedPoster, shape: 'tall', caption: 'Wheel-legged robot following a visitor' },
    ],
  },
]

function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

// Muted looping clip that only plays while on screen, with a visible
// play/pause control. With reduced motion it waits for the visitor to press play.
function EventVideo({ m }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const userPaused = useRef(prefersReducedMotion())

  useEffect(() => {
    const v = ref.current
    if (!v) return undefined
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {})
        else if (!e.isIntersecting) v.pause()
      },
      { threshold: 0.35 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  return (
    <>
      <video
        ref={ref}
        src={m.src}
        poster={m.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={m.caption}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={toggle}
      />
      <button
        type="button"
        className="event-tile__play"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} video: ${m.caption}`}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
        )}
      </button>
    </>
  )
}

function Tile({ m }) {
  return (
    <figure className={`event-tile event-tile--${m.shape}`}>
      <div className="event-tile__media">
        {m.type === 'video' ? (
          <EventVideo m={m} />
        ) : (
          <a href={m.src} target="_blank" rel="noreferrer" title="Open full size">
            <img src={m.src} alt={m.caption} loading="lazy" />
          </a>
        )}
        {m.type === 'video' && <span className="event-tile__badge mono">Video</span>}
      </div>
      <figcaption>{m.caption}</figcaption>
    </figure>
  )
}

export default function Events() {
  if (events.length === 0) return null
  return (
    <section className="section events" id="events">
      <div className="container">
        <p className="eyebrow mono"><span className="eyebrow__num">05</span> Events</p>
        <h2 className="section__title">Events I Joined</h2>
        <p className="section__lede">
          Conferences and meetups where I shared my work, met the robotics community and saw
          the latest robots up close.
        </p>

        {events.map((ev) => (
          <article className="event" key={ev.id} aria-labelledby={`${ev.id}-title`}>
            <header className="event__head">
              <div>
                <p className="event__meta mono">
                  <span className="event__role">{ev.role}</span>
                  <span>{ev.date}</span>
                </p>
                <h3 className="event__title" id={`${ev.id}-title`}>{ev.name}</h3>
                {ev.talk && (
                  <p className="event__talk">
                    <span className="mono">Talk</span> “{ev.talk}”
                  </p>
                )}
              </div>
              <p className="event__summary">{ev.summary}</p>
            </header>

            <div className="event__gallery">
              {ev.media.map((m) => (
                <Tile m={m} key={m.src} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
