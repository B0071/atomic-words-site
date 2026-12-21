import { useRef, useState } from 'react'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { collocationBricks } from '../data/collocations'

const REGISTERS = [
  ['all', 'All Pairs'],
  ['workplace', 'Workplace'],
  ['academic', 'Academic / Exam'],
]

export default function CollocationLab() {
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
    <Section id="collocation-lab">
      <SectionHeader
        eyebrow="ACT // COLLOCATION LAB"
        label="PHRASE PAIRING & SPOKEN CUE"
        title="Words stick in pairs, not isolation."
      >
        Select a <span className="key-u">register</span> and <span className="key-u">brick pair</span> to inspect how a
        collocation holds up in a live sentence.
      </SectionHeader>

      <div className="aw-lab-grid">
        <div className="card-box">
          <span className="mono-label">01 // REGISTER FILTER</span>
          <div className="aw-chip-row" role="group" aria-label="Filter collocations by register">
            {REGISTERS.map(([value, label]) => (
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
                {label}
              </button>
            ))}
          </div>

          <div className="mt-14">
            <span className="mono-label">02 // CHOOSE A COLLOCATION BRICK</span>
            <div className="aw-chip-row" role="group" aria-label="Select collocation brick">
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
                <strong>Spoken target:</strong> "{active.model}"
              </p>
            </div>
          </div>
        </div>

        <div className="card-box">
          <span className="mono-label">03 // SPOKEN RETRIEVAL CHECK</span>
          <h3 className="mt-6">Say it out loud before flipping the cue.</h3>
          <p className="muted-copy mt-6">
            Cover the target phrase in your head, answer the spoken situation, then reveal the model phrasing.
          </p>

          <div className="card-flat mt-12">
            <div className="mono-label">SITUATION</div>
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
              {revealed ? 'Hide model phrasing' : 'Reveal model phrasing'}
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
                ? Why collocations
              </button>
            </div>
          </div>

          <div id="awCueAnswerBox" className="card-flat mt-12" hidden={!revealed} aria-live="polite">
            <span className="mono-label">MODEL PHRASING</span>
            <p className="m-0 mt-6 fw-600">"{active.model}"</p>
          </div>
          <div id="awLabTipBox" className="aw-tip-popover" role="region" aria-label="Collocation note" hidden={!tipOpen}>
            <strong>Active retrieval rule:</strong> Learning <em>"mitigate"</em> alone leaves you searching for a noun
            or verb frame in speech; learning <em>"mitigate the risk"</em> gives you a ready-made slot.
          </div>
        </div>
      </div>
    </Section>
  )
}
