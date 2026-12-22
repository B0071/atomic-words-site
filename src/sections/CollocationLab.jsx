import { useRef, useState } from 'react'
import Part from '../components/Part'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useContent, useT } from '../i18n/useI18n'

const REGISTERS = ['all', 'workplace', 'academic']

export default function CollocationLab({ embedded = false }) {
  const t = useT().lab
  const { collocationBricks } = useContent()
  const [register, setRegister] = useState('all')
  const [selectedId, setSelectedId] = useState(collocationBricks[0].id)
  const [revealed, setRevealed] = useState(false)
  const [tipOpen, setTipOpen] = useState(false)
  const chipRefs = useRef({})

  const list = register === 'all' ? collocationBricks : collocationBricks.filter((b) => b.register === register)
  // If the filter hides the selected brick, fall back to the first one shown.
  const active = list.find((b) => b.id === selectedId) || list[0] || collocationBricks[0]

  const selectBrick = (id) => {
    setSelectedId(id)
    setRevealed(false)
  }

  const handleChipKey = (e, idx) => {
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % list.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + list.length) % list.length
    if (next === null) return
    e.preventDefault()
    const id = list[next].id
    selectBrick(id)
    chipRefs.current[id]?.focus()
  }

  return (
    <Part id="collocation-lab" embedded={embedded}>
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title} sub={embedded}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="aw-lab-grid">
        <div className="card-box">
          <span className="mono-label">{t.registerStep}</span>
          <div className="aw-chip-row" role="group" aria-label={t.registerGroup}>
            {REGISTERS.map((value) => (
              <button
                key={value}
                type="button"
                className="aw-chip"
                aria-pressed={register === value}
                onClick={() => {
                  setRegister(value)
                  setRevealed(false)
                }}
              >
                {t.registers[value]}
              </button>
            ))}
          </div>

          <div className="mt-14">
            <span className="mono-label">{t.brickStep}</span>
            <div className="aw-chip-row" role="group" aria-label={t.brickGroup}>
              {list.map((b, idx) => (
                <button
                  key={b.id}
                  ref={(el) => {
                    chipRefs.current[b.id] = el
                  }}
                  type="button"
                  className="aw-chip"
                  aria-pressed={b.id === active.id}
                  onClick={() => selectBrick(b.id)}
                  onKeyDown={(e) => handleChipKey(e, idx)}
                >
                  {b.phrase}
                </button>
              ))}
            </div>
          </div>

          <div className="aw-hatch-box">
            <div className="aw-hatch-inner" aria-live="polite">
              <div className="mono-label">{active.registerLabel}</div>
              <h3 className="mt-4">{active.phrase}</h3>
              <p className="muted-copy lab-target">
                <strong>{t.spokenTarget}</strong> "{active.model}"
              </p>
            </div>
          </div>
        </div>

        <div className="card-box">
          <span className="mono-label">{t.checkStep}</span>
          <h3 className="mt-6">{t.checkTitle}</h3>
          <p className="muted-copy mt-6">{t.checkBody}</p>

          <div className="card-flat mt-12">
            <div className="mono-label">{t.situation}</div>
            <p className="m-0 mt-6 fw-600">{active.cue}</p>
          </div>

          <div className="row-wrap gap-10 mt-12">
            <button
              type="button"
              className="btn-solid"
              aria-expanded={revealed}
              aria-controls="awCueAnswerBox"
              onClick={() => setRevealed((r) => !r)}
            >
              {revealed ? t.hide : t.reveal}
            </button>
            <div className="aw-tip-wrap">
              <button
                type="button"
                className="aw-tip-btn"
                aria-expanded={tipOpen}
                aria-controls="awLabTipBox"
                onClick={() => setTipOpen((open) => !open)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setTipOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setTipOpen(false)
                    e.currentTarget.blur()
                  }
                }}
              >
                {t.whyButton}
              </button>
            </div>
          </div>

          <div id="awCueAnswerBox" className="card-flat mt-12" hidden={!revealed} aria-live="polite">
            <span className="mono-label">{t.modelLabel}</span>
            <p className="m-0 mt-6 fw-600">"{active.model}"</p>
          </div>
          <div id="awLabTipBox" className="aw-tip-popover" role="region" aria-label={t.tipLabel} hidden={!tipOpen}>
            <Rich text={t.tip} />
          </div>
        </div>
      </div>
    </Part>
  )
}
