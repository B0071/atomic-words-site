import { useState } from 'react'
import Part from '../components/Part'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { isEmail } from '../hooks/validation'
import { fill } from '../i18n/format'
import { useContent, useT } from '../i18n/useI18n'

const TEST_SIZE = 10

function TenWordOutcome({ score, t }) {
  if (score >= 8) {
    return (
      <>
        {t.outcomeHigh}{' '}
        <a href="#final-cta" className="btn-outline outcome-cta">
          {t.remind}
        </a>
      </>
    )
  }
  if (score >= 5) {
    return (
      <>
        {t.outcomeMid}{' '}
        <a href="#pricing" className="btn-solid outcome-cta">
          {t.startFree}
        </a>
      </>
    )
  }
  return (
    <>
      {t.outcomeLow}{' '}
      <a href="#final-cta" className="btn-solid outcome-cta">
        {t.layFirst}
      </a>
    </>
  )
}

function TenWordTest() {
  const t = useT().fit
  const [checked, setChecked] = useState(() => Array(TEST_SIZE).fill(false))
  const score = checked.filter(Boolean).length

  const toggle = (idx) => setChecked((prev) => prev.map((value, i) => (i === idx ? !value : value)))

  return (
    <div className="card-box mt-22" id="tenWordTestBox">
      <span className="mono-label">{t.testLabel}</span>
      <h3 className="mt-4">{t.testTitle}</h3>
      <p className="muted-copy mt-4">{t.testBody}</p>

      <div className="grid-2 word-test-grid">
        {checked.map((isChecked, idx) => (
          <div key={idx} className="word-test-row">
            <label htmlFor={`w10-${idx}`} className="word-test-label">
              {fill(t.testRow, { n: idx + 1 })}
            </label>
            <input type="checkbox" id={`w10-${idx}`} checked={isChecked} onChange={() => toggle(idx)} />
          </div>
        ))}
      </div>

      <div className="row-between wrap gap-10 mt-14">
        <strong className="font-mono">{fill(t.score, { score })}</strong>
        <div aria-live="polite" className="fw-700">
          <TenWordOutcome score={score} t={t} />
        </div>
      </div>
    </div>
  )
}

function quizVerdict(answers, t) {
  const v = t.verdicts
  const [speechYes, threeWeekYes, skipYes, dreadYes, grammarYes, examSoonYes] = answers
  if (grammarYes || examSoonYes) {
    return { title: v.pause.title, body: grammarYes ? v.pause.grammar : v.pause.exam, href: '#pricing', cta: t.startFree }
  }
  if (speechYes && threeWeekYes && !skipYes && !dreadYes) {
    return { title: v.stay.title, body: v.stay.body, href: '#final-cta', cta: t.remind }
  }
  if (!threeWeekYes && skipYes) {
    return { title: v.fit.title, body: v.fit.body, href: '#pricing', cta: t.startFree }
  }
  return { title: v.mixed.title, body: v.mixed.body, href: '#pricing', cta: t.startFree }
}

function SwitchQuiz() {
  const t = useT().fit
  const { quizQuestions } = useContent()
  const [answers, setAnswers] = useState([])
  const step = answers.length
  const done = step >= quizQuestions.length
  const answer = (value) => setAnswers((prev) => [...prev, value])

  let stage
  if (done) {
    const verdict = quizVerdict(answers, t)
    stage = (
      <div className="card-flat">
        <h4>{verdict.title}</h4>
        <p className="muted-copy mt-6">{verdict.body}</p>
        <div className="row-wrap gap-10 mt-12">
          <a href={verdict.href} className="btn-solid">
            {verdict.cta}
          </a>
          <button type="button" className="btn-outline" onClick={() => setAnswers([])}>
            {t.again}
          </button>
        </div>
      </div>
    )
  } else {
    const q = quizQuestions[step]
    stage = (
      <>
        <p className="quiz-question">
          {step + 1}. {q.text}
        </p>
        <div className="row gap-10 mt-12">
          <button type="button" className="btn-solid" onClick={() => answer(true)}>
            {t.yes}
          </button>
          <button type="button" className="btn-outline" onClick={() => answer(false)}>
            {t.no}
          </button>
        </div>
      </>
    )
  }

  return (
    <div className="card-box mt-20" id="switchQuizBox">
      <div className="row-between wrap">
        <div>
          <span className="mono-label">{t.quizLabel}</span>
          <h3 className="mt-4">{t.quizTitle}</h3>
        </div>
        <div aria-label={t.quizProgress}>
          {quizQuestions.map((q, i) => (
            <span key={q.id}>
              <span className={`mono-label quiz-dot${i < step ? ' done' : ''}`}>{i + 1}</span>{' '}
            </span>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="mt-14">
        {stage}
      </div>
    </div>
  )
}

function HybridReminder() {
  const t = useT().fit
  const [formOpen, setFormOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)

  const submit = () => {
    const trimmed = email.trim()
    setStatus(isEmail(trimmed) ? { email: trimmed } : { invalid: true })
  }

  return (
    <div className="card-box mt-20">
      <h3>{t.hybridTitle}</h3>
      <p className="muted-copy mt-6">{t.hybridBody}</p>
      <div className="row-wrap gap-12 mt-12">
        <a href="#pricing" className="btn-solid">
          {t.startFree}
        </a>
        <button type="button" className="btn-outline" onClick={() => setFormOpen(true)}>
          {t.remind}
        </button>
      </div>
      {formOpen && (
        <div className="mt-12">
          <div className="row-wrap">
            <label htmlFor="remind30Email" className="sr-only">
              {t.emailLabel}
            </label>
            <input
              type="email"
              id="remind30Email"
              className="input-inline"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="button" className="btn-solid" onClick={submit}>
              {t.setReminder}
            </button>
          </div>
          <p aria-live="polite" className="mono-label mt-6">
            {status && (status.invalid ? t.invalidEmail : fill(t.reminderSet, status))}
          </p>
        </div>
      )}
    </div>
  )
}

export default function FitCheck({ embedded = false }) {
  const t = useT().fit
  return (
    <Part id="fit-check" embedded={embedded} className={embedded ? '' : 'section-inverted fit-check-section'}>
      <SectionHeader eyebrow={t.eyebrow} label={t.label} face="•_•" title={t.title} sub={embedded}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="grid-2 mt-22">
        <div className="card-box">
          <span className="mono-label">{t.stayTitle}</span>
          <ul className="card-list">
            {t.stayList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card-box">
          <span className="mono-label">{t.notForTitle}</span>
          <ul className="card-list">
            {t.notForList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <details className="fit-more mt-20">
        <summary className="btn-outline">{t.moreChecks}</summary>
        <TenWordTest />
        <SwitchQuiz />
      </details>
      <HybridReminder />
    </Part>
  )
}
