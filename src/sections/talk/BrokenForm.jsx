import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'

const PAGES = ['Personas', 'Fit Check', 'Health X-Ray', 'Pricing', 'Comparison', '390px Preview', 'Shop']

export default function BrokenForm({ preview }) {
  const [what, setWhat] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [pending, submit] = useMockSubmit()
  const [device] = useState(() => `${navigator.platform || 'Desktop'} · Browser (${preview})`)

  const handleSubmit = (e) => {
    e.preventDefault()
    const ok = Boolean(what.trim())
    setError(ok ? '' : 'Please describe what happened.')
    if (ok) submit(() => setSubmitted(true))
  }

  return (
    <>
      <h3>Something’s broken</h3>
      <form noValidate onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="brWhat">What happened? *</label>
          <textarea id="brWhat" rows="3" required value={what} onChange={(e) => setWhat(e.target.value)} />
          <span className="field-error">{error}</span>
        </div>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="brPage">Page or feature</label>
            <select id="brPage">
              {PAGES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="brDevice">Device / browser</label>
            <input type="text" id="brDevice" defaultValue={device} />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="brShot">Screenshot upload (optional)</label>
          <input type="file" id="brShot" accept="image/*" />
        </div>
        <div className="form-field">
          <label htmlFor="brEmail">Email (optional)</label>
          <input type="email" id="brEmail" />
        </div>
        <button type="submit" className="btn-solid" disabled={pending}>
          Send report
        </button>
        <div aria-live="polite" className="mt-10">
          {submitted && <Ticket number="AW-20421">Issue logged. Thanks for flagging it.</Ticket>}
        </div>
        <p className="mono-label mt-8">Privacy: Diagnostic text is used only to reproduce and fix issues.</p>
      </form>
    </>
  )
}
