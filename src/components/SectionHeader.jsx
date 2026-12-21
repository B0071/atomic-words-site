// "■ ACT // …" eyebrow row, headline and optional lead paragraph.
export default function SectionHeader({ eyebrow, label, face, title, children }) {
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
