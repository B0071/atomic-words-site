import { useState } from 'react'
import Section from '../components/Section'
import { xrayItems } from '../data/healthXray'

function XrayCard({ item, locked, onUnlock }) {
  const [tipOpen, setTipOpen] = useState(false)
  const badge = item.proOnly ? (locked ? 'LOCKED · PRO' : 'PRO') : 'FREE'

  return (
    <article className="xray-card" aria-label={item.title}>
      <div className="row-between wrap">
        <span className="mono-label">Sample learner data</span>
        <span className="eyebrow-tag">{badge}</span>
      </div>
      <h3 className="mt-8">{item.title}</h3>
      <p className="fw-700 mt-6">"{item.question}"</p>
      <p className="muted-copy mt-4">{item.purpose}</p>

      <div className={locked ? 'xray-locked-overlay' : undefined}>
        <div className={locked ? 'xray-blurred-body' : undefined}>
          <div className="chart-legend">
            <span>{item.legend}</span>
          </div>
          <button
            type="button"
            className="btn-outline xray-inspect-btn"
            disabled={locked}
            aria-expanded={locked ? undefined : tipOpen}
            onClick={() => setTipOpen((open) => !open)}
          >
            <span>{item.sampleSummary}</span>
            <span>Inspect ▾</span>
          </button>
        </div>

        {locked ? (
          <div className="xray-lock-banner">
            <span className="mono-label">🔒 Unlock with Pro</span>
            <button type="button" className="btn-pill" onClick={onUnlock}>
              Preview Pro view
            </button>
          </div>
        ) : (
          <div className="card-flat mt-8" hidden={!tipOpen} aria-live="polite">
            <span className="mono-label">TOOLTIP INSIGHT</span>
            <p className="xray-tip-text">{item.tooltip}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default function HealthXray() {
  const [proView, setProView] = useState(false)

  return (
    <Section id="health-xray">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ ACT // VOCABULARY HEALTH X-RAY</span>
        <span className="mono-label">SAMPLE LEARNER DATA</span>
      </div>
      <h2>Most apps show streaks and XP. Atomic Words shows what is actually sticking.</h2>
      <div className="row-wrap mt-12">
        <span className="mono-label">PREVIEW TIER:</span>
        <button type="button" className={`btn-pill${!proView ? ' active' : ''}`} onClick={() => setProView(false)}>
          Free Plan (2 X-Rays + 4 Locked)
        </button>
        <button type="button" className={`btn-pill${proView ? ' active' : ''}`} onClick={() => setProView(true)}>
          Pro Plan (All 6 X-Rays)
        </button>
      </div>
      <div className="grid-2 mt-22">
        {xrayItems.map((item) => (
          <XrayCard key={item.id} item={item} locked={!proView && item.proOnly} onUnlock={() => setProView(true)} />
        ))}
      </div>
    </Section>
  )
}
