import { fill } from '../i18n/format'
import { useT } from '../i18n/useI18n'

// Confirmation box shown after a (mock) form submission.
export default function Ticket({ number, children }) {
  const t = useT().talk
  return (
    <div className="card-flat">
      <strong>{fill(t.ticket, { number })}</strong> — {children}
    </div>
  )
}
