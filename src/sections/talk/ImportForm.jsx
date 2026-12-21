import { useRef, useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { isEmail } from '../../hooks/validation'
import { useT } from '../../i18n/useI18n'

// Keys; the labels are in the interface strings (importForm.apps / .scopes).
const APPS = ['anki', 'quizlet', 'memrise', 'drops', 'duolingo', 'docs', 'paper', 'other']
const SCOPES = ['all', 'difficult', 'unsure']
const LEVELS = ['A2', 'B1', 'B2', 'C1', 'C2']
const PLANS = ['Free', 'Pro', 'Believer'] // plan names are not translated
const MAX_FILE_BYTES = 10 * 1024 * 1024

export default function ImportForm() {
  const all = useT()
  const t = all.importForm
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [app, setApp] = useState(APPS[0])
  const [consent, setConsent] = useState(false)
  const [fileMeta, setFileMeta] = useState('') // file name and size, or 'tooBig'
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
      setFileMeta('tooBig')
      if (fileRef.current) fileRef.current.value = ''
      return
    }
    setFileMeta(`${file.name} (${(file.size / 1024).toFixed(1)} KB)`)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = { name: !name.trim(), email: !isEmail(email), consent: !consent }
    setErrors(next)
    if (next.name || next.email || next.consent) return
    submit(() => setSubmitted(true))
  }

  return (
    <>
      <h3>{t.title}</h3>
      <form noValidate onSubmit={handleSubmit}>
        {/* Honeypot: real users never see or fill this. */}
        <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="impName">{t.name}</label>
            <input type="text" id="impName" required value={name} onChange={(e) => setName(e.target.value)} />
            <span className="field-error">{errors.name && t.errName}</span>
          </div>
          <div className="form-field">
            <label htmlFor="impEmail">{t.email}</label>
            <input type="email" id="impEmail" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <span className="field-error">{errors.email && t.errEmail}</span>
          </div>
        </div>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="impApp">{t.app}</label>
            <select id="impApp" value={app} onChange={(e) => setApp(e.target.value)}>
              {APPS.map((a) => (
                <option key={a} value={a}>
                  {t.apps[a]}
                </option>
              ))}
            </select>
          </div>
          {app === 'other' && (
            <div className="form-field">
              <label htmlFor="impOtherText">{t.other}</label>
              <input type="text" id="impOtherText" />
            </div>
          )}
          <div className="form-field">
            <label htmlFor="impCount">{t.count}</label>
            <input type="number" id="impCount" min="1" max="50000" placeholder={t.countPlaceholder} />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="impFile">{t.file}</label>
          <input type="file" id="impFile" accept=".csv,.txt,.apkg" ref={fileRef} onChange={handleFile} />
          <div className="mono-label mt-4">{fileMeta === 'tooBig' ? t.fileTooBig : fileMeta}</div>
          <input type="url" id="impLink" placeholder={t.link} className="mt-8" />
        </div>
        <fieldset className="import-scope">
          <legend className="mono-label">{t.scope}</legend>
          {SCOPES.map((scope, i) => (
            <span key={scope}>
              <label className={i < SCOPES.length - 1 ? 'import-scope-option' : undefined}>
                <input type="radio" name="impScope" value={scope} defaultChecked={i === 0} /> {t.scopes[scope]}
              </label>{' '}
            </span>
          ))}
        </fieldset>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="impLevel">{t.level}</label>
            <select id="impLevel" defaultValue="B2">
              {LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="impPlan">{t.plan}</label>
            <select id="impPlan" defaultValue="Pro">
              {PLANS.map((p) => (
                <option key={p}>{p}</option>
              ))}
              <option value="none">{t.notYet}</option>
            </select>
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="impNotes">{t.notes}</label>
          <textarea id="impNotes" rows="3" />
        </div>
        <div className="form-field">
          <label className="consent-label">
            <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>{t.consent}</span>
          </label>
          <span className="field-error">{errors.consent && t.errConsent}</span>
        </div>
        <button type="submit" className="btn-solid" disabled={pending}>
          {pending ? t.submitting : t.submit}
        </button>
        <div aria-live="polite" className="mt-12">
          {submitted && <Ticket number="AW-20418">{t.done}</Ticket>}
        </div>
        <p className="mono-label mt-10">{t.privacy}</p>
      </form>
    </>
  )
}
