// "■ ACT // …" eyebrow row, headline and optional lead paragraph.
// With `sub`, it is the smaller header of a part inside a section:
// just the mono label, an h3 and the lead.
export default function SectionHeader({ eyebrow, label, face, title, sub = false, children }) {
  if (sub) {
    return (
      <>
        <span className="mono-label">{label}</span>
        <h3 className="part-title">{title}</h3>
        {children && <p className="lead-copy">{children}</p>}
      </>
    )
  }
  return (
    <>
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ {eyebrow}</span>
        <span className="mono-label">
          {label}
          {face && (
            <>
              {' '}
              <Face>{face}</Face>
            </>
          )}
        </span>
      </div>
      <h2>{title}</h2>
      {children && <p className="lead-copy">{children}</p>}
    </>
  )
}

// Decorative kaomoji such as •_• — hidden from screen readers.
export function Face({ children }) {
  return (
    <span className="nowrap" aria-hidden="true">
      {children}
    </span>
  )
}
