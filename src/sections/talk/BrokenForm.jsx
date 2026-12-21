import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { fill } from '../../i18n/format'
import { useT } from '../../i18n/useI18n'
import { ChipPicker, MoreDetails } from './FormBits'

export default function BrokenForm() {
  const all = useT()
  const t = all.brokenForm
  const [where, setWhere] = useState(0)
  const [what, setWhat] = useState('')
  const [shot, setShot] = useState('')
  const [error, setError] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [pending, submit] = useMockSubmit()
  // Sent along with the report so nobody has to type it.
  const [device] = useState(() => navigator.platform || 'Desktop')

  const handleSubmit = (e) => {
    e.preventDefault()
    const ok = Boolean(what.trim())
    setError(!ok)
    if (ok) submit(() => setSubmitted(true))
  }

  return (
    <>
      <h3>{t.title}</h3>
      <form noValidate className="talk-form" onSubmit={handleSubmit}>
        <ChipPicker
          label={t.where}
          options={t.pages.map((p, i) => ({ value: i, label: p }))}
          value={where}
          onChange={setWhere}
        />
        <div className="form-field">
          <label htmlFor="brWhat">{t.what}</label>
          <textarea
            id="brWhat"
            rows="3"
            required
            placeholder={t.placeholder}
            value={what}
            onChange={(e) => setWhat(e.target.value)}
          />
          <span className="field-error">{error && t.errWhat}</span>
          <span className="mono-label mt-4">{fill(t.device, { device })}</span>
        </div>
        <MoreDetails label={all.talk.more}>
          <div className="form-field">
            <label htmlFor="brShot" className="drop-zone drop-zone-sm">
              <span className="drop-zone-title">{t.screenshot}</span>
              <span className="mono-label">{shot || t.screenshotHint}</span>
            </label>
            <input
              type="file"
              id="brShot"
              className="drop-zone-input"
              accept="image/*"
              onChange={(e) => setShot(e.target.files[0]?.name || '')}
            />
          </div>
          <div className="form-field">
            <label htmlFor="brEmail">{all.talk.emailOptional}</label>
            <input type="email" id="brEmail" placeholder="you@example.com" />
          </div>
        </MoreDetails>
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
