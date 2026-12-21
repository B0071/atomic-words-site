import { useEffect, useState } from 'react'
import Section from '../components/Section'
import { Face } from '../components/SectionHeader'
import Rich from '../components/Rich'
import { specimenWords } from '../data/hero'
import { useT } from '../i18n/useI18n'
import { botLinkProps } from '../links'

const FADE_START_MS = 120
const FADE_STEP_MS = 55
const LIGHT_UP_MS = 820

export default function Hero() {
  const t = useT().hero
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
        <span className="eyebrow-tag">■ {t.eyebrow}</span>
        <span className="mono-label">{t.label}</span>
      </div>

      <div className="hero-grid">
        <div>
          <h1>
            <Rich text={t.title} /> <Face>•_•</Face>
          </h1>
          <p className="lead-copy">
            <Rich text={t.lead} />
          </p>

          <div className="hero-actions">
            <a {...botLinkProps} className="btn-solid">
              {t.ctaPrimary}
            </a>
            <a href="#health-xray" className="btn-outline">
              {t.ctaSecondary}
            </a>
          </div>
          <p className="mono-label mt-8">{t.noCard}</p>

          <div className="stat-strip" role="list" aria-label={t.statsLabel}>
            {t.stats.map((stat) => (
              <div key={stat} className="stat-cell" role="listitem">
                {stat}
              </div>
            ))}
          </div>
        </div>

        <div className="card-box" id="heroSpecimenCard">
          <div className="row-between">
            <span className="mono-label">SUNDAY_DUMP_30.DOCX</span>
            <button type="button" className="btn-pill" onClick={handleReplay}>
              {t.replay}
            </button>
          </div>

          <ul className="specimen-list" aria-label={t.listLabel}>
            {specimenWords.map((word, idx) => (
              <li key={word} className={`specimen-item${idx < fadedCount ? ' faded-out' : ''}`}>
                {word}
              </li>
            ))}
          </ul>

          <div className={`single-brick-stage${lit ? ' lit' : ''}`}>
            <div className="mono-label brick-stage-label">{t.brickLabel}</div>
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
