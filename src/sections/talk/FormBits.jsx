// Small building blocks shared by the Talk-to-us forms.

// One-tap choices instead of a dropdown. Behaves like a radio group.
export function ChipPicker({ label, options, value, onChange }) {
  return (
    <div className="form-chips">
      <span className="form-chips-label">{label}</span>
      <div className="aw-chip-row" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className="aw-chip"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// Optional fields stay folded away until someone wants them.
export function MoreDetails({ label, children }) {
  return (
    <details className="form-more">
      <summary>{label}</summary>
      <div className="form-more-body">{children}</div>
    </details>
  )
}
