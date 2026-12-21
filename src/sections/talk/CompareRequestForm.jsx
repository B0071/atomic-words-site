import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'
import { fill } from '../../i18n/format'
import { useT } from '../../i18n/useI18n'

export default function CompareRequestForm({ tracker, onAddRequest }) {
  const t = useT().compareForm
  const [appName, setAppName] = useState('')
  const [error, setError] = useState(false)
  const [loggedApp, setLoggedApp] = useState('')
  const [pending, submit] = useMockSubmit()

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = appName.trim()
    setError(!name)
    if (!name) return
    submit(() => {
      onAddRequest(name)
      setLoggedApp(name)
    })
  }

  return (
    <>
      <h3>{t.title}</h3>
      <p className="muted-copy">{t.intro}</p>
      <form noValidate className="mt-12" onSubmit={handleSubmit}>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="crAppName">{t.app}</label>
            <input type="text" id="crAppName" required value={appName} onChange={(e) => setAppName(e.target.value)} />
            <span className="field-error">{error && t.errApp}</span>
          </div>
          <div className="form-field">
            <label htmlFor="crAppUrl">{t.url}</label>
            <input type="url" id="crAppUrl" placeholder="https://" />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="crLike">{t.like}</label>
          <input type="text" id="crLike" />
        </div>
        <div className="form-field">
          <label htmlFor="crFrustrate">{t.frustrate}</label>
          <input type="text" id="crFrustrate" />
        </div>
        <div className="form-field">
          <label htmlFor="crEmail">{t.email}</label>
          <input type="email" id="crEmail" />
        </div>
        <button type="submit" className="btn-solid" disabled={pending}>
          {t.submit}
        </button>
        <div aria-live="polite" className="mt-10">
          {loggedApp && <Ticket number="AW-20420">{fill(t.done, { app: loggedApp })}</Ticket>}
        </div>
        <p className="mono-label mt-8">{t.privacy}</p>
      </form>

      <div className="card-flat mt-18">
        <span className="mono-label">{t.rulesLabel}</span>
        <p className="muted-copy compare-rules">{t.rules}</p>
      </div>

      <div className="mt-16">
        <span className="mono-label">{t.trackerLabel}</span>
        <div className="stack-8 mt-8">
          {tracker.map((c, i) => (
            <div key={`${c.app}-${i}`} className="card-flat row-between wrap">
              <strong>{c.app}</strong>
              <span className="mono-label">
                {t.statuses[c.status]} · {fill(t.requests, { n: c.requests })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
