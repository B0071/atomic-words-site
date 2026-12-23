import { useState } from 'react'
import Section from '../components/Section'
import { useContent, useT } from '../i18n/useI18n'

function XrayCard({ item, locked, onUnlock }) {
  const t = useT().xray
  const [tipOpen, setTipOpen] = useState(false)
  const badge = item.proOnly ? (locked ? t.lockedPro : t.pro) : t.free

  return (
    <article className="xray-card" aria-label={item.title}>
      <div className="row-between wrap">
        <span className="mono-label">{t.sample}</span>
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
            <span>{t.inspect}</span>
          </button>
        </div>

        {locked ? (
          <div className="xray-lock-banner">
            <span className="mono-label">{t.unlock}</span>
            <button type="button" className="btn-pill" onClick={onUnlock}>
              {t.previewPro}
            </button>
          </div>
        ) : (
          <div className="card-flat mt-8" hidden={!tipOpen} aria-live="polite">
            <span className="mono-label">{t.tooltip}</span>
            <p className="xray-tip-text">{item.tooltip}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default function HealthXray({ children }) {
  const t = useT().xray
  const { xrayItems } = useContent()
  const [proView, setProView] = useState(false)

  return (
    <Section id="health-xray">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ {t.eyebrow}</span>
        <span className="mono-label">{t.label}</span>
      </div>
      <h2>{t.title}</h2>
      <div className="row-wrap mt-12">
        <span className="mono-label">{t.previewTier}</span>
        <button type="button" className={`btn-pill${!proView ? ' active' : ''}`} onClick={() => setProView(false)}>
          {t.freeTier}
        </button>
        <button type="button" className={`btn-pill${proView ? ' active' : ''}`} onClick={() => setProView(true)}>
          {t.proTier}
        </button>
      </div>
      <div className="grid-2 mt-22">
        {xrayItems.map((item) => (
          <XrayCard key={item.id} item={item} locked={!proView && item.proOnly} onUnlock={() => setProView(true)} />
        ))}
      </div>
      {children}
    </Section>
  )
}
