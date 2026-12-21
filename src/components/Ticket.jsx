// Confirmation box shown after a (mock) form submission.
export default function Ticket({ number, children }) {
  return (
    <div className="card-flat">
      <strong>Ticket #{number}</strong> — {children}
    </div>
  )
}
