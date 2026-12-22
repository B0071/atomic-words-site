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
    <div className="card-flat stay-put-verdict persona-ba">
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
    <div className="persona-block persona-ba">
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

      <p className="persona-result fw-700">{fill(t.result, persona)}</p>
    </div>
  )
}

function Chevron({ dir }) {
  return (
    <svg width="16" height="16" viewBox="0 0 12 12" aria-hidden="true">
      <path
        d={dir === 'prev' ? 'M7.5 2 3.5 6l4 4' : 'M4.5 2l4 4-4 4'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  )
}

// Previous / next buttons step through the personas (wrapping around),
// so readers don't have to go back to the tab list.
function PersonaStepper({ index, total, prev, next, onStep }) {
  const t = useT().personas
  return (
    <div className="persona-stepper">
      <span className="mono-label persona-stepper-count">{fill(t.counter, { n: index + 1, total })}</span>
      <button
        type="button"
        className="persona-step-btn"
        aria-label={fill(t.prevPersona, { name: prev.name })}
        title={fill(t.prevPersona, { name: prev.name })}
        onClick={() => onStep(-1)}
      >
        <span className="persona-step-box">
          <Chevron dir="prev" />
        </span>
      </button>
      <button
        type="button"
        className="persona-step-btn"
        aria-label={fill(t.nextPersona, { name: next.name })}
        title={fill(t.nextPersona, { name: next.name })}
        onClick={() => onStep(1)}
      >
        <span className="persona-step-box">
          <Chevron dir="next" />
        </span>
      </button>
    </div>
  )
}

function PersonaPanel({ persona, mode, onModeChange, stepper }) {
  const t = useT().personas
  return (
    <div className="card-box persona-panel" role="tabpanel" aria-labelledby={`tab-${persona.id}`}>
      {stepper}
      <div className="row gap-14 persona-head">
        <div className="persona-portrait-frame">
          <Portrait id={persona.id} label={fill(t.portrait, persona)} />
        </div>
        <div>
          <span className="mono-label persona-kicker">{t.kicker}</span>
          <h3 className="persona-name">
            {persona.name}, {persona.age}
          </h3>
          <div className="muted-copy">{persona.role}</div>
          <div className="row-wrap persona-tags">
            <span className="eyebrow-tag">{persona.level}</span>
            <span className="eyebrow-tag">{fill(t.plan, persona)}</span>
          </div>
        </div>
      </div>

      <blockquote className="persona-quote">"{persona.quote}"</blockquote>

      <div className="persona-block persona-problems">
        <span className="mono-label">{t.problem}</span>
        <ul className="persona-list">
          {persona.problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      </div>

      <div className="persona-block persona-helps-block">
        <span className="mono-label">{t.helps}</span>
        <ul className="persona-helps">
          {persona.helps.map((h) => (
            <li key={h.feature}>
              <strong className="persona-help-name">{h.feature}</strong>
              <span className="persona-help-text">{h.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {persona.stayPut ? (
        <StayPutVerdict />
      ) : (
        <BeforeAfter persona={persona} mode={mode} onModeChange={onModeChange} />
      )}

      <p className="muted-copy persona-not-ideal">
        <strong>{t.notIdeal}</strong> {persona.notIdealIf}
      </p>

      <div className="row-wrap gap-10 persona-ctas">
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

export default function Personas({ children }) {
  const t = useT().personas
  const { personas } = useContent()
  const [personaId, setPersonaId] = useState(personas[0].id)
  const [mode, setMode] = useState('after')
  const tabRefs = useRef({})

  const persona = personas.find((p) => p.id === personaId) || personas[0]
  const index = personas.indexOf(persona)
  const at = (step) => personas[(index + step + personas.length) % personas.length]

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
        <div className="persona-panel-wrap">
          <PersonaPanel
            persona={persona}
            mode={mode}
            onModeChange={setMode}
            stepper={
              <PersonaStepper
                index={index}
                total={personas.length}
                prev={at(-1)}
                next={at(1)}
                onStep={(step) => select(at(step).id)}
              />
            }
          />
        </div>
      </div>
      {children}
    </Section>
  )
}
