import { useState } from 'react'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { brickDemoWords } from '../data/brickDemo'

export default function BrickDemo() {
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
        ? `✓ Cemented: "${current.collocation}" recalled on cue.`
        : `Not quite — "${current.answer}" fits "${current.collocation}" best. Try again.`,
    )
  }

  return (
    <Section id="product-demo">
      <SectionHeader eyebrow="ACT III // TRY ONE BRICK" label="NO SIGNUP REQUIRED" title="Test a single brick right now.">
        Pick a word, check its <span className="key-u">collocation and pronunciation</span>, and test active recall
        in one tap.
      </SectionHeader>

      <div className="card-box mt-20">
        <div className="pill-row" role="tablist" aria-label="Sample brick words">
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
              <span className="mono-label">COLLOCATION</span>
              <div className="fw-700 mt-2">{current.collocation}</div>
            </div>
          </div>
          <p className="muted-copy mt-12">
            <em>"{current.example}"</em>
          </p>
          <div className="card-flat mt-14">
            <span className="mono-label">RECALL PROMPT</span>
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
    </Section>
  )
}
