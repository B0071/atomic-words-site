import { useState } from 'react'
import Section from '../components/Section'
import { audioClips, testimonials } from '../data/testimonials'

function AudioClipCard({ clip }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="card-box">
      <span className="mono-label">{clip.meta}</span>
      <h3 className="mt-4">{clip.speaker}</h3>
      <p className="muted-copy clip-week1">{clip.week1}</p>
      <p className="clip-week8">{clip.week8}</p>
      <div className="row gap-10 mt-10">
        <button type="button" className="btn-outline" onClick={() => setPlaying(true)}>
          ▶ Play (Mock)
        </button>
        <span className="mono-label clip-status">{playing ? 'Playing mock waveform (0:14)…' : 'Week 1 → Week 8'}</span>
      </div>
    </div>
  )
}

function TestimonialCard({ t }) {
  const initials = t.name
    .split(' ')
    .map((part) => part[0])
    .join('')
  return (
    <div className="t-card">
      <div>
        <div className="row-between">
          <div className="row">
            <span className="brick-avatar" aria-hidden="true">
              {initials}
            </span>
            <div>
              <strong className="t-name">
                {t.name} {t.flag}
              </strong>
              <span className="mono-label">
                {t.country} · {t.time}
              </span>
            </div>
          </div>
          <span className="eyebrow-tag">{t.plan}</span>
        </div>
        <p className="t-quote">"{t.quote}"</p>
      </div>
      <div className="mono-label">{t.level}</div>
    </div>
  )
}

const half = Math.ceil(testimonials.length / 2)
const ROW_ONE = testimonials.slice(0, half)
const ROW_TWO = testimonials.slice(half)

// Each marquee row repeats its cards once so the loop is seamless.
function MarqueeRow({ items, reverse = false }) {
  return (
    <div className={`marquee-track${reverse ? ' reverse' : ''}`}>
      {[...items, ...items].map((t, i) => (
        <TestimonialCard key={`${t.name}-${i}`} t={t} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <Section id="testimonials">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ ACT // PROOF</span>
        <span className="mono-label">SAMPLE LEARNER STORIES</span>
      </div>
      <h2>4.8 average · 12,400+ learners · 78% still active after 60 days</h2>

      <div className="grid-3 mt-20">
        {audioClips.map((clip) => (
          <AudioClipCard key={clip.id} clip={clip} />
        ))}
      </div>

      <div className="marquee-wrapper mt-24">
        <MarqueeRow items={ROW_ONE} />
      </div>
      <div className="marquee-wrapper mt-14">
        <MarqueeRow items={ROW_TWO} reverse />
      </div>

      <div className="mobile-t-carousel mt-20">
        {testimonials.map((t) => (
          <TestimonialCard key={t.name} t={t} />
        ))}
      </div>
      <div className="carousel-dots" aria-hidden="true" />
    </Section>
  )
}
