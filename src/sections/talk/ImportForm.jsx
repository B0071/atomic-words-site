import { useRef, useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { isEmail } from '../../hooks/validation'

const APPS = ['Anki', 'Quizlet', 'Memrise', 'Drops', 'Duolingo notes', 'Docs/Excel', 'Paper notebook', 'Other']
const SCOPES = ['Everything', 'Only my difficult words', 'Not sure']
const LEVELS = ['A2', 'B1', 'B2', 'C1', 'C2']
const PLANS = ['Free', 'Pro', 'Believer', 'Not yet']
const MAX_FILE_BYTES = 10 * 1024 * 1024

export default function ImportForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [app, setApp] = useState(APPS[0])
  const [consent, setConsent] = useState(false)
  const [fileMeta, setFileMeta] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [pending, submit] = useMockSubmit()
  const fileRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) {
      setFileMeta('')
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileMeta('File exceeds 10 MB limit.')
      if (fileRef.current) fileRef.current.value = ''
      return
    }
    setFileMeta(`${file.name} (${(file.size / 1024).toFixed(1)} KB)`)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {
      name: name.trim() ? '' : 'Name is required.',
      email: isEmail(email) ? '' : 'Valid email is required.',
      consent: consent ? '' : 'Consent is required.',
    }
    setErrors(next)
    if (next.name || next.email || next.consent) return
    submit(() => setSubmitted(true))
  }

  return (
    <>
      <h3>Import my words</h3>
      <form noValidate onSubmit={handleSubmit}>
        {/* Honeypot: real users never see or fill this. */}
        <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="impName">Your name *</label>
            <input type="text" id="impName" required value={name} onChange={(e) => setName(e.target.value)} />
            <span className="field-error">{errors.name}</span>
          </div>
          <div className="form-field">
            <label htmlFor="impEmail">Email address *</label>
            <input type="email" id="impEmail" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <span className="field-error">{errors.email}</span>
          </div>
        </div>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="impApp">Current app *</label>
            <select id="impApp" value={app} onChange={(e) => setApp(e.target.value)}>
              {APPS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
          {app === 'Other' && (
            <div className="form-field">
              <label htmlFor="impOtherText">Specify other app *</label>
              <input type="text" id="impOtherText" />
            </div>
          )}
          <div className="form-field">
            <label htmlFor="impCount">Approximate number of words</label>
            <input type="number" id="impCount" min="1" max="50000" placeholder="e.g. 250" />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="impFile">File upload (CSV/TXT/APKG, 10 MB max) or link</label>
          <input type="file" id="impFile" accept=".csv,.txt,.apkg" ref={fileRef} onChange={handleFile} />
          <div className="mono-label mt-4">{fileMeta}</div>
          <input type="url" id="impLink" placeholder="Or paste export link (optional)" className="mt-8" />
        </div>
        <fieldset className="import-scope">
          <legend className="mono-label">What should we import?</legend>
          {SCOPES.map((scope, i) => (
            <span key={scope}>
              <label className={i < SCOPES.length - 1 ? 'import-scope-option' : undefined}>
                <input type="radio" name="impScope" value={scope} defaultChecked={i === 0} /> {scope}
              </label>{' '}
            </span>
          ))}
        </fieldset>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="impLevel">Your level</label>
            <select id="impLevel" defaultValue="B2">
              {LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="impPlan">Your plan</label>
            <select id="impPlan" defaultValue="Pro">
              {PLANS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="impNotes">Notes</label>
          <textarea id="impNotes" rows="3" />
        </div>
        <div className="form-field">
          <label className="consent-label">
            <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>I agree to my file being used only for this import. *</span>
          </label>
          <span className="field-error">{errors.consent}</span>
        </div>
        <button type="submit" className="btn-solid" disabled={pending}>
          {pending ? 'Submitting…' : 'Submit import request'}
        </button>
        <div aria-live="polite" className="mt-12">
          {submitted && <Ticket number="AW-20418">Got it. We'll convert your words and email you within 48 hours.</Ticket>}
        </div>
        <p className="mono-label mt-10">Privacy: Your files are used only for import and deleted afterwards.</p>
      </form>
    </>
  )
}
