import { useState } from 'react'
import Section from '../components/Section'
import { isEmail } from '../hooks/validation'

function SignupForm() {
  const [email, setEmail] = useState('')
  const [word, setWord] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!isEmail(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSuccess(`✓ Free starter ready for ${trimmed}. Brick #1 queued.`)
  }

  return (
    <form className="mt-12" noValidate onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="finalEmailInput">Email address *</label>
        <input
          type="email"
          id="finalEmailInput"
          required
          placeholder="learner@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <span className="field-error">{error}</span>
      </div>
      <div className="form-field">
        <label htmlFor="finalWordInput">First brick word (optional)</label>
        <input
          type="text"
          id="finalWordInput"
          placeholder="e.g. mitigate"
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
      </div>
      <button type="submit" className="btn-solid">
        Start free →
      </button>
      <p className="mono-label mt-8">Upgrade to Pro or Believer anytime.</p>
      <div aria-live="polite" className="fw-700 mt-8">
        {success}
      </div>
    </form>
  )
}

export default function FinalCta() {
  return (
    <Section id="final-cta">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ ACT IX // START HERE</span>
        <span className="mono-label">ONE BRICK TODAY</span>
      </div>
      <h2>
        Save another 30-word PDF and forget it by Friday, or lay one brick today and still own it next month.
      </h2>

      <div className="grid-2 mt-20">
        <div className="card-box">
          <span className="mono-label">STEP 02 // CREATE YOUR FREE ACCOUNT</span>
          <h3 className="mt-6">Lay your first brick in 60 seconds.</h3>
          <SignupForm />
        </div>

        <div className="card-box">
          <span className="mono-label">FOUNDER NOTE</span>
          <div className="row gap-12 mt-10">
            <div className="persona-portrait-frame founder-portrait" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="56" height="56">
                <rect width="64" height="64" fill="var(--bg-surface)" />
                <circle cx="32" cy="24" r="11" fill="currentColor" />
                <path d="M12 58 C14 42, 50 42, 52 58 Z" fill="currentColor" />
              </svg>
            </div>
            <div>
              <strong>Bekhruz S.</strong>
              <div className="mono-label">Builder, Atomic Words</div>
            </div>
          </div>
          <p className="muted-copy mt-12">
            I used to keep massive vocabulary lists and still freeze when someone asked a direct question in English. One
            brick at a time—reviewed before it slips—changed how I prepare and speak.
          </p>
        </div>
      </div>
    </Section>
  )
}
