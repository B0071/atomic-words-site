import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { fill } from '../../i18n/format'
import { useT } from '../../i18n/useI18n'

const CATEGORIES = ['feature', 'minigame', 'wordlist', 'integration', 'design', 'other']

export default function IdeaForm({ onAddIdea }) {
  const all = useT()
  const t = all.ideaForm
  const [category, setCategory] = useState(CATEGORIES[0])
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [pending, submit] = useMockSubmit()

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = title.trim()
    const next = { title: !trimmed, desc: !desc.trim() }
    setErrors(next)
    if (next.title || next.desc) return
    submit(() => {
      onAddIdea({ title: trimmed, category })
      setSubmitted(true)
    })
  }

  return (
    <>
      <h3>{t.title}</h3>
      <form noValidate onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="ideaCat">{t.category}</label>
          <select id="ideaCat" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {all.board.categories[c]}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="ideaTitle">{fill(t.ideaTitle, { count: title.length })}</label>
          <input type="text" id="ideaTitle" maxLength={80} required value={title} onChange={(e) => setTitle(e.target.value)} />
          <span className="field-error">{errors.title && t.errTitle}</span>
        </div>
        <div className="form-field">
          <label htmlFor="ideaDesc">{fill(t.desc, { count: desc.length })}</label>
          <textarea id="ideaDesc" maxLength={600} rows="3" required value={desc} onChange={(e) => setDesc(e.target.value)} />
          <span className="field-error">{errors.desc && t.errDesc}</span>
        </div>
        <div className="form-field">
          <label htmlFor="ideaUse">{t.use}</label>
          <input type="text" id="ideaUse" />
        </div>
        <div className="form-field">
          <label htmlFor="ideaEmail">{all.talk.emailOptional}</label>
          <input type="email" id="ideaEmail" />
        </div>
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
