import { useState } from 'react'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { quizQuestions } from '../data/fitCheck'
import { isEmail } from '../hooks/validation'

const TEST_SIZE = 10

function TenWordOutcome({ score }) {
  if (score >= 8) {
    return (
      <>
        Your method works. Keep it.{' '}
        <a href="#final-cta" className="btn-outline outcome-cta">
          Remind me in 30 days
        </a>
      </>
    )
  }
  if (score >= 5) {
    return (
      <>
        Close. Try laying 1 brick a day alongside your current method for 14 days.{' '}
        <a href="#pricing" className="btn-solid outcome-cta">
          Start free
        </a>
      </>
    )
  }
  return (
    <>
      Your words are fading. Atomic Words was built for this.{' '}
      <a href="#final-cta" className="btn-solid outcome-cta">
        Lay your first brick
      </a>
    </>
  )
}

function TenWordTest() {
  const [checked, setChecked] = useState(() => Array(TEST_SIZE).fill(false))
  const score = checked.filter(Boolean).length

  const toggle = (idx) => setChecked((prev) => prev.map((value, i) => (i === idx ? !value : value)))

  return (
    <div className="card-box mt-22" id="tenWordTestBox">
      <span className="mono-label">INLINE SELF-AUDIT // NO SIGNUP</span>
      <h3 className="mt-4">The 10-Word Spoken Test</h3>
      <p className="muted-copy mt-4">
        Step 1: Write or think of 10 words you learned about 3 weeks ago. Step 2: Check each one you used in a spoken
        sentence without looking.
      </p>

      <div className="grid-2 word-test-grid">
        {checked.map((isChecked, idx) => (
          <div key={idx} className="word-test-row">
            <label htmlFor={`w10-${idx}`} className="word-test-label">
              Word #{idx + 1}: Used it in a spoken sentence without looking
            </label>
            <input type="checkbox" id={`w10-${idx}`} checked={isChecked} onChange={() => toggle(idx)} />
          </div>
        ))}
      </div>

      <div className="row-between wrap gap-10 mt-14">
        <strong className="font-mono">SCORE: {score} / 10 (Threshold: 8)</strong>
        <div aria-live="polite" className="fw-700">
          <TenWordOutcome score={score} />
        </div>
      </div>
    </div>
  )
}

function quizVerdict(answers) {
  const [speechYes, threeWeekYes, skipYes, dreadYes, grammarYes, examSoonYes] = answers
  if (grammarYes || examSoonYes) {
    return {
      title: 'Honest pause before switching.',
      body: grammarYes
        ? 'If you need a structured grammar course from scratch, start with a grammar foundation first.'
        : 'If your exam or deadline is within 7 days, short-term cramming makes sense for tomorrow—Atomic Words is built for lasting recall.',
      href: '#pricing',
      cta: 'Start free',
    }
  }
  if (speechYes && threeWeekYes && !skipYes && !dreadYes) {
    return {
      title: 'Stay put.',
      body: "Your current system already supports 3-week recall and live speech without backlog dread. Don't pay a switching cost unnecessarily.",
      href: '#final-cta',
      cta: 'Remind me in 30 days',
    }
  }
  if (!threeWeekYes && skipYes) {
    return {
      title: 'Good fit.',
      body: 'Words slipping after 3+ weeks plus regular skipped days is the exact gap Atomic Words was designed to calm.',
      href: '#pricing',
      cta: 'Start free',
    }
  }
  return {
    title: 'Try it alongside.',
    body: 'Mixed signals: test 1 brick a day on Free for 14 days alongside your current habit and judge by your own recall.',
    href: '#pricing',
    cta: 'Start free',
  }
}

function SwitchQuiz() {
  const [answers, setAnswers] = useState([])
  const step = answers.length
  const done = step >= quizQuestions.length
  const answer = (value) => setAnswers((prev) => [...prev, value])

  let stage
  if (done) {
    const verdict = quizVerdict(answers)
    stage = (
      <div className="card-flat">
        <h4>{verdict.title}</h4>
        <p className="muted-copy mt-6">{verdict.body}</p>
        <div className="row-wrap gap-10 mt-12">
          <a href={verdict.href} className="btn-solid">
            {verdict.cta}
          </a>
          <button type="button" className="btn-outline" onClick={() => setAnswers([])}>
            Take the quiz again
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
            Yes
          </button>
          <button type="button" className="btn-outline" onClick={() => answer(false)}>
            No
          </button>
        </div>
      </>
    )
  }

  return (
    <div className="card-box mt-20" id="switchQuizBox">
      <div className="row-between wrap">
        <div>
          <span className="mono-label">6-QUESTION DIAGNOSTIC</span>
          <h3 className="mt-4">Should you switch?</h3>
        </div>
        <div aria-label="Quiz progress">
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
  const [formOpen, setFormOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const submit = () => {
    const trimmed = email.trim()
    setStatus(
      isEmail(trimmed)
        ? `30-day reminder scheduled for ${trimmed} (sample confirmation).`
        : 'Enter a valid email address first.',
    )
  }

  return (
    <div className="card-box mt-20">
      <h3>Not sure? Run both for 14 days.</h3>
      <p className="muted-copy mt-6">
        Keep your current method. Lay one brick a day on Free. If your 10-word test improves, switch. If it doesn’t,
        you’ve lost nothing.
      </p>
      <div className="row-wrap gap-12 mt-12">
        <a href="#pricing" className="btn-solid">
          Start free
        </a>
        <button type="button" className="btn-outline" onClick={() => setFormOpen(true)}>
          Remind me in 30 days
        </button>
      </div>
      {formOpen && (
        <div className="mt-12">
          <div className="row-wrap">
            <label htmlFor="remind30Email" className="sr-only">
              Email for 30-day reminder
            </label>
            <input
              type="email"
              id="remind30Email"
              className="input-inline"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="button" className="btn-solid" onClick={submit}>
              Set reminder
            </button>
          </div>
          <p aria-live="polite" className="mono-label mt-6">
            {status}
          </p>
        </div>
      )}
    </div>
  )
}

export default function FitCheck() {
  return (
    <Section id="fit-check" className="section-inverted fit-check-section">
      <SectionHeader
        eyebrow="ACT // HONEST FIT CHECK"
        label="NO HARD SELL"
        face="•_•"
        title="The best method is the one that’s already working."
      >
        If you can pick 10 words you learned three weeks ago and use at least 8 in a spoken sentence without looking,
        and you rarely skip 2–3 days in a row, <span className="key-u">keep your system</span>. Switching has a cost,
        and you’d be paying it for nothing.
      </SectionHeader>

      <div className="grid-2 mt-22">
        <div className="card-box">
          <span className="mono-label">STAY WITH YOUR METHOD IF…</span>
          <ul className="card-list">
            <li>You use most new words in real speaking or writing within a week.</li>
            <li>You can still recall words after 3+ weeks.</li>
            <li>You rarely skip 2–3 days in a row.</li>
            <li>Your system feels sustainable, with no backlog dread.</li>
            <li>You’re happy with the tools you already use.</li>
          </ul>
        </div>

        <div className="card-box">
          <span className="mono-label">ATOMIC WORDS ISN’T BUILT FOR…</span>
          <ul className="card-list">
            <li>Absolute beginners who need a grammar course.</li>
            <li>Learners of languages other than English.</li>
            <li>Last-minute crammers: cramming works for tomorrow’s exam.</li>
            <li>Anyone unwilling to spend ~15 minutes most days.</li>
            <li>Anyone who wants a streak-and-XP game.</li>
          </ul>
        </div>
      </div>

      <TenWordTest />
      <SwitchQuiz />
      <HybridReminder />
    </Section>
  )
}
