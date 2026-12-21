import { useRef } from 'react'
import { useT } from '../i18n/useI18n'

const THEMES = ['light', 'dark', 'reader']

const ICONS = {
  light: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="6" cy="6" r="2.4" />
      <path d="M6 0.5v1.6M6 9.9v1.6M0.5 6h1.6M9.9 6h1.6M2.1 2.1l1.1 1.1M8.8 8.8l1.1 1.1M2.1 9.9l1.1-1.1M8.8 3.2l1.1-1.1" />
    </g>
  ),
  dark: <path d="M8.6 1.2a5 5 0 1 0 2.2 7.3A4.2 4.2 0 0 1 8.6 1.2z" fill="currentColor" />,
  reader: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M0.8 2.6 6 3.8l5.2-1.2v7.2L6 11 0.8 9.8z" />
      <path d="M6 3.8V11" />
    </g>
  ),
}

// Three-way colour mode picker: Light / Dark / Reader (warm paper).
// Square segments, 24px tall to match the language box; each button
// keeps a 44px-tall tap area.
export default function ThemeSwitch({ theme, onChange }) {
  const t = useT().nav
  const refs = useRef({})

  const move = (step) => {
    const next = THEMES[(THEMES.indexOf(theme) + step + THEMES.length) % THEMES.length]
    onChange(next)
    refs.current[next]?.focus()
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      move(1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      move(-1)
    }
  }

  return (
    <div className="theme-seg" role="radiogroup" aria-label={t.theme} onKeyDown={onKeyDown}>
      {THEMES.map((value) => (
        <button
          key={value}
          ref={(el) => {
            refs.current[value] = el
          }}
          type="button"
          role="radio"
          className="theme-seg-btn"
          aria-checked={theme === value}
          aria-label={t.themes[value]}
          title={t.themes[value]}
          tabIndex={theme === value ? 0 : -1}
          onClick={() => onChange(value)}
        >
          <span className="theme-seg-box" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12">
              {ICONS[value]}
            </svg>
          </span>
        </button>
      ))}
    </div>
  )
}
