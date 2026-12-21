import { useRef, useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { isEmail } from '../../hooks/validation'
import { useT } from '../../i18n/useI18n'
import { ChipPicker, MoreDetails } from './FormBits'

// Keys; the labels are in the interface strings (importForm.apps / .scopes).
const APPS = ['anki', 'quizlet', 'memrise', 'drops', 'duolingo', 'docs', 'paper', 'other']
const SCOPES = ['all', 'difficult', 'unsure']
const LEVELS = ['A2', 'B1', 'B2', 'C1', 'C2']
const MAX_FILE_BYTES = 10 * 1024 * 1024

export default function ImportForm() {
  const t = useT().importForm
  const [app, setApp] = useState(APPS[0])
  const [scope, setScope] = useState(SCOPES[0])
  const [level, setLevel] = useState('B2')
  const [email, setEmail] = useState('')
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
    const next = { email: !isEmail(email), consent: !consent }
    setErrors(next)
    if (next.email || next.consent) return
    submit(() => setSubmitted(true))
  }

  return (
    <>
      <h3>{t.title}</h3>
      <p className="muted-copy mt-4">{t.intro}</p>
      <form noValidate className="talk-form" onSubmit={handleSubmit}>
        {/* Honeypot: real users never see or fill this. */}
        <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />

        <ChipPicker
          label={t.app}
          options={APPS.map((a) => ({ value: a, label: t.apps[a] }))}
          value={app}
          onChange={setApp}
        />

        <div className="form-field">
          <label htmlFor="impFile" className="drop-zone">
            <span className="drop-zone-title">{t.file}</span>
            <span className="mono-label">{fileMeta === 'tooBig' ? t.fileTooBig : fileMeta || t.fileHint}</span>
          </label>
          <input
            type="file"
            id="impFile"
            className="drop-zone-input"
            accept=".csv,.txt,.apkg"
            ref={fileRef}
            onChange={handleFile}
          />
          <input type="url" id="impLink" placeholder={t.link} aria-label={t.link} className="mt-8" />
        </div>

        <div className="form-field">
          <label htmlFor="impEmail">{t.email}</label>
          <input
            type="email"
            id="impEmail"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <span className="field-error">{errors.email && t.errEmail}</span>
        </div>

        <MoreDetails label={t.more}>
          <ChipPicker
            label={t.scope}
            options={SCOPES.map((s) => ({ value: s, label: t.scopes[s] }))}
            value={scope}
            onChange={setScope}
          />
          <ChipPicker label={t.level} options={LEVELS.map((l) => ({ value: l, label: l }))} value={level} onChange={setLevel} />
          <div className="form-field">
            <label htmlFor="impNotes">{t.notes}</label>
            <textarea id="impNotes" rows="2" />
          </div>
        </MoreDetails>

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
