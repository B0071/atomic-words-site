import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { useT } from '../../i18n/useI18n'
import { ChipPicker, MoreDetails } from './FormBits'

const CATEGORIES = ['feature', 'minigame', 'wordlist', 'integration', 'design', 'other']

export default function IdeaForm() {
  const all = useT()
  const t = all.ideaForm
  const [category, setCategory] = useState(CATEGORIES[0])
  const [idea, setIdea] = useState('')
  const [error, setError] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [pending, submit] = useMockSubmit()

  const handleSubmit = (e) => {
    e.preventDefault()
    const ok = Boolean(idea.trim())
    setError(!ok)
    if (ok) submit(() => setSubmitted(true))
  }

  return (
    <>
      <h3>{t.title}</h3>
      <form noValidate className="talk-form" onSubmit={handleSubmit}>
        <ChipPicker
          label={t.kind}
          options={CATEGORIES.map((c) => ({ value: c, label: t.categories[c] }))}
          value={category}
          onChange={setCategory}
        />
        <div className="form-field">
          <label htmlFor="ideaText">{t.idea}</label>
          <textarea
            id="ideaText"
            rows="3"
            maxLength={600}
            required
            placeholder={t.placeholder}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
          />
          <span className="field-error">{error && t.errIdea}</span>
        </div>
        <MoreDetails label={all.talk.more}>
          <div className="form-field">
            <label htmlFor="ideaUse">{t.use}</label>
            <input type="text" id="ideaUse" />
          </div>
          <div className="form-field">
            <label htmlFor="ideaEmail">{all.talk.emailOptional}</label>
            <input type="email" id="ideaEmail" placeholder="you@example.com" />
          </div>
        </MoreDetails>
        <button type="submit" className="btn-solid" disabled={pending}>
          {t.submit}
        </button>
        <div aria-live="polite" className="mt-10">
          {submitted && <Ticket number="AW-20419">{t.done}</Ticket>}
        </div>
        <p className="mono-label mt-8">{t.privacy}</p>
      </form>
    </>
  )
}
