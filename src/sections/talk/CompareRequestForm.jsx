import { useState } from 'react'
import Ticket from '../../components/Ticket'
import { useMockSubmit } from '../../hooks/useMockSubmit'

export default function CompareRequestForm({ tracker, onAddRequest }) {
  const [appName, setAppName] = useState('')
  const [error, setError] = useState('')
  const [loggedApp, setLoggedApp] = useState('')
  const [pending, submit] = useMockSubmit()

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = appName.trim()
    setError(name ? '' : 'App name is required.')
    if (!name) return
    submit(() => {
      onAddRequest(name)
      setLoggedApp(name)
    })
  }

  return (
    <>
      <h3>Request a comparison</h3>
      <p className="muted-copy">Don’t see your app here? Tell us and we’ll compare it honestly, including where it beats us.</p>
      <form noValidate className="mt-12" onSubmit={handleSubmit}>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="crAppName">App name *</label>
            <input type="text" id="crAppName" required value={appName} onChange={(e) => setAppName(e.target.value)} />
            <span className="field-error">{error}</span>
          </div>
          <div className="form-field">
            <label htmlFor="crAppUrl">App website link</label>
            <input type="url" id="crAppUrl" placeholder="https://" />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="crLike">What do you like about it?</label>
          <input type="text" id="crLike" />
        </div>
        <div className="form-field">
          <label htmlFor="crFrustrate">What frustrates you?</label>
          <input type="text" id="crFrustrate" />
        </div>
        <div className="form-field">
          <label htmlFor="crEmail">Email (optional, for notification)</label>
          <input type="email" id="crEmail" />
        </div>
        <button type="submit" className="btn-solid" disabled={pending}>
          Request comparison
        </button>
        <div aria-live="polite" className="mt-10">
          {loggedApp && <Ticket number="AW-20420">Logged "{loggedApp}" in the comparison tracker.</Ticket>}
        </div>
        <p className="mono-label mt-8">Privacy: Used only to log and reply on comparison requests.</p>
      </form>

      <div className="card-flat mt-18">
        <span className="mono-label">COMPARISON RULES</span>
        <p className="muted-copy compare-rules">
          We show rival strengths, link dated pricing pages, and welcome error reports from anyone.
        </p>
      </div>

      <div className="mt-16">
        <span className="mono-label">COMPARISON TRACKER</span>
        <div className="stack-8 mt-8">
          {tracker.map((c, i) => (
            <div key={`${c.app}-${i}`} className="card-flat row-between wrap">
              <strong>{c.app}</strong>
              <span className="mono-label">
                {c.status} · {c.requests} requests
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
