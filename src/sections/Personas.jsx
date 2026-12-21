import { useRef, useState } from 'react'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import Portrait from '../components/Portrait'
import { useCountUp } from '../hooks/useCountUp'
import { fill } from '../i18n/format'
import { useContent, useT } from '../i18n/useI18n'

function StayPutVerdict() {
  const t = useT().personas
  const [bookmarked, setBookmarked] = useState(false)
  return (
    <div className="card-flat stay-put-verdict">
      <span className="mono-label">{t.verdict}</span>
      <h3 className="mt-4">{t.verdictTitle}</h3>
      <p className="muted-copy mt-6">{t.verdictBody}</p>
      <div className="row-wrap gap-10 mt-12">
        <a href="#tenWordTestBox" className="btn-solid">
          {t.takeTest}
        </a>
        <button type="button" className="btn-outline" onClick={() => setBookmarked(true)}>
          {t.bookmark}
        </button>
      </div>
      <div aria-live="polite" className="mono-label mt-8">
        {bookmarked && t.bookmarked}
      </div>
    </div>
  )
}

function BeforeAfter({ persona, mode, onModeChange }) {
  const t = useT().personas
  const isAfter = mode === 'after'
  const m = isAfter ? persona.after : persona.before
  const progress = useCountUp(`${persona.id}-${mode}`, isAfter)
  const count = (value) => Math.round(progress * value)

  const metrics = isAfter
    ? [
        [t.laid, count(m.laid)],
        [t.mature, count(m.mature)],
        [t.recall, `${count(m.recall)}%`],
        [t.dailyTime, fill(t.minPerDay, { n: count(m.timeMin) })],
      ]
    : [
        [t.saved, m.saved],
        [t.used, m.used],
        [t.recall, `${m.recall}%`],
        [t.dailyTime, fill(t.minPerDay, { n: m.timeMin })],
      ]

  return (
    <div className="mt-16">
      <div className="row-between wrap">
        <span className="mono-label">{t.beforeAfter}</span>
        <div role="group" aria-label={t.toggleLabel} className="row gap-6">
          <button type="button" className={`btn-pill${!isAfter ? ' active' : ''}`} onClick={() => onModeChange('before')}>
            {t.before}
          </button>
          <button type="button" className={`btn-pill${isAfter ? ' active' : ''}`} onClick={() => onModeChange('after')}>
            {t.after}
          </button>
        </div>
      </div>

      <div className="metrics-4">
        {metrics.map(([label, value]) => (
          <div key={label} className={`metric-box${!isAfter ? ' before-state' : ''}`}>
            <div className="mono-label">{label}</div>
            <div className="metric-val">{value}</div>
          </div>
        ))}
      </div>

      <p className="mt-12 fw-700">{fill(t.result, persona)}</p>
    </div>
  )
}

function PersonaPanel({ persona, mode, onModeChange }) {
  const t = useT().personas
  return (
    <div className="card-box persona-panel" role="tabpanel" aria-labelledby={`tab-${persona.id}`}>
      <div className="row gap-14">
        <div className="persona-portrait-frame">
          <Portrait id={persona.id} label={fill(t.portrait, persona)} />
        </div>
        <div>
          <span className="eyebrow-tag persona-kicker">{t.kicker}</span>
          <h3 className="persona-name">
            {persona.name}, {persona.age}
          </h3>
          <div className="muted-copy">{persona.role}</div>
          <div className="row-wrap mt-6">
            <span className="eyebrow-tag">{persona.level}</span>
            <span className="eyebrow-tag">{fill(t.plan, persona)}</span>
          </div>
        </div>
      </div>

      <blockquote className="persona-quote">"{persona.quote}"</blockquote>

      <div className="mt-16">
        <span className="mono-label">{t.problem}</span>
        <ul className="persona-list">
          {persona.problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      </div>

      <div className="mt-16">
        <span className="mono-label">{t.helps}</span>
        <ul className="persona-list gap-6">
          {persona.helps.map((h) => (
            <li key={h.feature}>
              <strong>[{h.feature}]</strong> {h.text}
            </li>
          ))}
        </ul>
      </div>

      {persona.stayPut ? (
        <StayPutVerdict />
      ) : (
        <BeforeAfter persona={persona} mode={mode} onModeChange={onModeChange} />
      )}

      <p className="muted-copy mt-14">
        <strong>{t.notIdeal}</strong> {persona.notIdealIf}
      </p>

      <div className="row-wrap gap-10 mt-16">
        <a href="#pricing" className="btn-solid">
          {t.startFree}
        </a>
        <a href="#pricing" className="btn-outline">
          {t.seePro}
        </a>
      </div>
    </div>
  )
}

export default function Personas() {
  const t = useT().personas
  const { personas } = useContent()
  const [personaId, setPersonaId] = useState(personas[0].id)
  const [mode, setMode] = useState('after')
  const tabRefs = useRef({})

  const persona = personas.find((p) => p.id === personaId) || personas[0]

  const select = (id, focus = false) => {
    setPersonaId(id)
    setMode('after')
    if (focus) tabRefs.current[id]?.focus()
  }

  // Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern).
  const handleKey = (e, idx) => {
    const last = personas.length - 1
    const targets = {
      ArrowDown: (idx + 1) % personas.length,
      ArrowRight: (idx + 1) % personas.length,
      ArrowUp: (idx - 1 + personas.length) % personas.length,
      ArrowLeft: (idx - 1 + personas.length) % personas.length,
      Home: 0,
      End: last,
    }
    if (!(e.key in targets)) return
    e.preventDefault()
    select(personas[targets[e.key]].id, true)
  }

  return (
    <Section id="personas">
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title}>
        {t.lead}
      </SectionHeader>

      <div className="persona-layout mt-22">
        <div className="persona-tablist" role="tablist" aria-label={t.tabsLabel}>
          {personas.map((p, idx) => {
            const selected = p.id === persona.id
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[p.id] = el
                }}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className={`persona-tab-btn${p.stayPut ? ' stay-put' : ''}`}
                onClick={() => select(p.id)}
                onKeyDown={(e) => handleKey(e, idx)}
              >
                <span className="persona-thumb-wrap">
                  <Portrait id={p.id} />
                </span>
                <span>
                  <strong className="persona-tab-name">{p.name}</strong>
                  <span className="persona-role-meta mono-label persona-tab-role">{p.role}</span>
                  <span className="persona-tag-line persona-tab-tag">{p.stayPut ? t.stayPut : p.tag}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div>
          <PersonaPanel persona={persona} mode={mode} onModeChange={setMode} />
        </div>
      </div>
    </Section>
  )
}
