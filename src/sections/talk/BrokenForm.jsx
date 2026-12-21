import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { useT } from '../../i18n/useI18n'

export default function BrokenForm() {
  const all = useT()
  const t = all.brokenForm
  const [what, setWhat] = useState('')
  const [error, setError] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [pending, submit] = useMockSubmit()
  const [platform] = useState(() => navigator.platform || 'Desktop')

  const handleSubmit = (e) => {
    e.preventDefault()
    const ok = Boolean(what.trim())
    setError(!ok)
    if (ok) submit(() => setSubmitted(true))
  }

  return (
    <>
      <h3>{t.title}</h3>
      <form noValidate onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="brWhat">{t.what}</label>
          <textarea id="brWhat" rows="3" required value={what} onChange={(e) => setWhat(e.target.value)} />
          <span className="field-error">{error && t.errWhat}</span>
        </div>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="brPage">{t.page}</label>
            <select id="brPage">
              {t.pages.map((p, i) => (
                <option key={i} value={i}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="brDevice">{t.device}</label>
            <input type="text" id="brDevice" defaultValue={`${platform} · ${t.browser}`} />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="brShot">{t.screenshot}</label>
          <input type="file" id="brShot" accept="image/*" />
        </div>
        <div className="form-field">
          <label htmlFor="brEmail">{all.talk.emailOptional}</label>
          <input type="email" id="brEmail" />
        </div>
        <button type="submit" className="btn-solid" disabled={pending}>
          {t.submit}
        </button>
        <div aria-live="polite" className="mt-10">
          {submitted && <Ticket number="AW-20421">{t.done}</Ticket>}
        </div>
        <p className="mono-label mt-8">{t.privacy}</p>
      </form>
    </>
  )
}
