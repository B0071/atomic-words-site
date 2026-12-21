import { useEffect, useState } from 'react'
import Section from '../components/Section'
import { Face } from '../components/SectionHeader'
import { specimenWords } from '../data/hero'

const FADE_START_MS = 120
const FADE_STEP_MS = 55
const LIGHT_UP_MS = 820

export default function Hero() {
  const [replay, setReplay] = useState(0)
  const [fadedCount, setFadedCount] = useState(0)
  const [lit, setLit] = useState(true)

  // Strike the crammed words out one by one, then light up the single brick.
  useEffect(() => {
    if (replay === 0) return undefined
    const timers = specimenWords.map((_, idx) =>
      setTimeout(() => setFadedCount(idx + 1), FADE_START_MS + idx * FADE_STEP_MS),
    )
    timers.push(setTimeout(() => setLit(true), LIGHT_UP_MS))
    return () => timers.forEach(clearTimeout)
  }, [replay])

  const handleReplay = () => {
    setFadedCount(0)
    setLit(false)
    setReplay((n) => n + 1)
  }

  return (
    <Section id="top" reveal={false}>
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ ACT I // THE THESIS</span>
        <span className="mono-label">SPACED ACTIVE RECALL</span>
      </div>

      <div className="hero-grid">
        <div>
          <h1>
            You don’t have a memory problem. You have a <span className="key-u">cramming problem</span>.{' '}
            <Face>•_•</Face>
          </h1>
          <p className="lead-copy">
            Every Sunday you save 30 new C1 words. A week later <span className="key-u">most have faded</span>,
            and when someone actually speaks to you, you reach for <em>"very good"</em> instead. Saving isn’t
            learning.
          </p>

          <div className="hero-actions">
            <a href="#final-cta" className="btn-solid">
              Start free: lay your first brick →
            </a>
            <a href="#health-xray" className="btn-outline">
              Inspect Health X-Ray
            </a>
          </div>
          <p className="mono-label mt-8">No card required. Upgrade anytime.</p>

          <div className="stat-strip" role="list" aria-label="Core cadence metrics">
            <div className="stat-cell" role="listitem">1 brick at a time</div>
            <div className="stat-cell" role="listitem">15 min a day</div>
            <div className="stat-cell" role="listitem">80–85% target retention</div>
          </div>
        </div>

        <div className="card-box" id="heroSpecimenCard">
          <div className="row-between">
            <span className="mono-label">SUNDAY_DUMP_30.DOCX</span>
            <button type="button" className="btn-pill" onClick={handleReplay}>
              Replay Brick
            </button>
          </div>

          <ul className="specimen-list" aria-label="30 crammed words fading">
            {specimenWords.map((word, idx) => (
              <li key={word} className={`specimen-item${idx < fadedCount ? ' faded-out' : ''}`}>
                {word}
              </li>
            ))}
          </ul>

          <div className={`single-brick-stage${lit ? ' lit' : ''}`}>
            <div className="mono-label brick-stage-label">1 CEMENTED BRICK // ACTIVE RECALL</div>
            <div className="brick-stage-word">mitigate</div>
            <div className="brick-stage-example">
              <em>"We need to mitigate the risk before launch."</em>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
