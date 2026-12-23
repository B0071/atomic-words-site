import { useState } from 'react'
import Part from '../components/Part'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { fill } from '../i18n/format'
import { useContent, useT } from '../i18n/useI18n'

export default function BrickDemo({ embedded = false }) {
  const t = useT().demo
  const { brickDemoWords } = useContent()
  const [index, setIndex] = useState(0)
  const [feedback, setFeedback] = useState('')
  const current = brickDemoWords[index]

  const selectWord = (idx) => {
    setIndex(idx)
    setFeedback('')
  }

  const answer = (option) => {
    setFeedback(
      option === current.answer
        ? fill(t.correct, current)
        : fill(t.wrong, current),
    )
  }

  return (
    <Part id="word-card" embedded={embedded}>
      {/* Inside the "Try a brick" section the outer header already says all this. */}
      {!embedded && (
        <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title}>
          <Rich text={t.lead} />
        </SectionHeader>
      )}

      <div className="card-box mt-20">
        <div className="pill-row" role="tablist" aria-label={t.wordsLabel}>
          {brickDemoWords.map((item, idx) => (
            <button
              key={item.word}
              type="button"
              className={`pill-tab${idx === index ? ' active' : ''}`}
              role="tab"
              aria-selected={idx === index}
              onClick={() => selectWord(idx)}
            >
              {item.word}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-18">
          <div className="demo-head">
            <div>
              <h3 className="demo-word">
                {current.word}{' '}
                <span className="mono-label fw-400">
                  {current.ipa} · {current.pos}
                </span>
              </h3>
              <p className="mt-6 mb-0">{current.meaning}</p>
            </div>
            <div className="card-flat">
              <span className="mono-label">{t.collocation}</span>
              <div className="fw-700 mt-2">{current.collocation}</div>
            </div>
          </div>
          <p className="muted-copy mt-12">
            <em>"{current.example}"</em>
          </p>
          <div className="card-flat mt-14">
            <span className="mono-label">{t.prompt}</span>
            <p className="demo-prompt">{current.prompt}</p>
            <div className="row-wrap">
              {current.options.map((option) => (
                <button key={option} type="button" className="btn-outline" onClick={() => answer(option)}>
                  {option}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="demo-feedback">
              {feedback}
            </div>
          </div>
        </div>
      </div>
    </Part>
  )
}
