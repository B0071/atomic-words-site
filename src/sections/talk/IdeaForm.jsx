import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'

const CATEGORIES = ['Feature', 'Mini-game', 'Word list', 'Integration', 'Design', 'Other']

export default function IdeaForm({ onAddIdea }) {
  const [category, setCategory] = useState(CATEGORIES[0])
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [pending, submit] = useMockSubmit()

  const handleSubmit = (e) => {
    e.preventDefault()
    const t = title.trim()
    const next = { title: t ? '' : 'Title is required.', desc: desc.trim() ? '' : 'Description is required.' }
    setErrors(next)
    if (next.title || next.desc) return
    submit(() => {
      onAddIdea({ title: t, category })
      setSubmitted(true)
    })
  }

  return (
    <>
      <h3>Share an idea</h3>
      <form noValidate onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="ideaCat">Category</label>
          <select id="ideaCat" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="ideaTitle">Title * ({title.length}/80)</label>
          <input type="text" id="ideaTitle" maxLength={80} required value={title} onChange={(e) => setTitle(e.target.value)} />
          <span className="field-error">{errors.title}</span>
        </div>
        <div className="form-field">
          <label htmlFor="ideaDesc">Description * ({desc.length}/600)</label>
          <textarea id="ideaDesc" maxLength={600} rows="3" required value={desc} onChange={(e) => setDesc(e.target.value)} />
          <span className="field-error">{errors.desc}</span>
        </div>
        <div className="form-field">
          <label htmlFor="ideaUse">How would you use it?</label>
          <input type="text" id="ideaUse" />
        </div>
        <div className="form-field">
          <label htmlFor="ideaEmail">Email (optional)</label>
          <input type="email" id="ideaEmail" />
        </div>
        <button type="submit" className="btn-solid" disabled={pending}>
          Post idea
        </button>
        <div aria-live="polite" className="mt-10">
          {submitted && <Ticket number="AW-20419">Idea added to the board.</Ticket>}
        </div>
        <p className="mono-label mt-8">Privacy: Submitted ideas are reviewed for the product roadmap.</p>
      </form>
    </>
  )
}
