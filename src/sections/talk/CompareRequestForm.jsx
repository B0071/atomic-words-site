import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { fill } from '../../i18n/format'
import { useT } from '../../i18n/useI18n'
import { MoreDetails } from './FormBits'

// Brand names, not translated.
const QUICK_APPS = ['Babbel', 'Busuu', 'LingQ', 'Clozemaster', 'Mondly']

export default function CompareRequestForm() {
  const all = useT()
  const t = all.compareForm
  const [appName, setAppName] = useState('')
  const [error, setError] = useState(false)
  const [loggedApp, setLoggedApp] = useState('')
  const [pending, submit] = useMockSubmit()

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = appName.trim()
    setError(!name)
    if (!name) return
    submit(() => setLoggedApp(name))
  }

  return (
    <>
      <h3>{t.title}</h3>
      <p className="muted-copy mt-4">{t.intro}</p>
      <form noValidate className="talk-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="crAppName">{t.app}</label>
          <input
            type="text"
            id="crAppName"
            required
            placeholder={t.placeholder}
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
          />
          <span className="field-error">{error && t.errApp}</span>
          <div className="aw-chip-row mt-8" role="group" aria-label={t.quick}>
            <span className="form-chips-label form-chips-inline">{t.quick}</span>
            {QUICK_APPS.map((name) => (
              <button
                key={name}
                type="button"
                className="aw-chip"
                aria-pressed={appName === name}
                onClick={() => setAppName(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <MoreDetails label={all.talk.more}>
          <div className="form-field">
            <label htmlFor="crThoughts">{t.thoughts}</label>
            <textarea id="crThoughts" rows="2" />
          </div>
          <div className="form-field">
            <label htmlFor="crEmail">{all.talk.emailOptional}</label>
            <input type="email" id="crEmail" placeholder="you@example.com" />
          </div>
        </MoreDetails>
        <button type="submit" className="btn-solid" disabled={pending}>
          {t.submit}
        </button>
        <div aria-live="polite" className="mt-10">
          {loggedApp && <Ticket number="AW-20420">{fill(t.done, { app: loggedApp })}</Ticket>}
        </div>
        <p className="mono-label mt-8">{t.rules}</p>
      </form>
    </>
  )
}
