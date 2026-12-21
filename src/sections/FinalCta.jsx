import { useState } from 'react'
import Section from '../components/Section'
import { isEmail } from '../hooks/validation'
import { fill } from '../i18n/format'
import { useT } from '../i18n/useI18n'

function SignupForm() {
  const t = useT().final
  const [email, setEmail] = useState('')
  const [word, setWord] = useState('')
  const [error, setError] = useState(false)
  const [successFor, setSuccessFor] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!isEmail(trimmed)) {
      setError(true)
      return
    }
    setError(false)
    setSuccessFor(trimmed)
  }

  return (
    <form className="mt-12" noValidate onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="finalEmailInput">{t.email}</label>
        <input
          type="email"
          id="finalEmailInput"
          required
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <span className="field-error">{error && t.errEmail}</span>
      </div>
      <div className="form-field">
        <label htmlFor="finalWordInput">{t.word}</label>
        <input
          type="text"
          id="finalWordInput"
          placeholder={t.wordPlaceholder}
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
      </div>
      <button type="submit" className="btn-solid">
        {t.submit}
      </button>
      <p className="mono-label mt-8">{t.upgrade}</p>
      <div aria-live="polite" className="fw-700 mt-8">
        {successFor && fill(t.done, { email: successFor })}
      </div>
    </form>
  )
}

export default function FinalCta() {
  const t = useT().final
  return (
    <Section id="final-cta">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ {t.eyebrow}</span>
        <span className="mono-label">{t.label}</span>
      </div>
      <h2>{t.title}</h2>

      <div className="grid-2 mt-20">
        <div className="card-box">
          <span className="mono-label">{t.stepLabel}</span>
          <h3 className="mt-6">{t.stepTitle}</h3>
          <SignupForm />
        </div>

        <div className="card-box">
          <span className="mono-label">{t.founderLabel}</span>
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
              <div className="mono-label">{t.founderRole}</div>
            </div>
          </div>
          <p className="muted-copy mt-12">{t.founderNote}</p>
        </div>
      </div>
    </Section>
  )
}
