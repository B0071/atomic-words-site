import { useEffect, useRef, useState } from 'react'
import { LANGUAGES } from '../i18n/languages'
import { useLanguage, useT } from '../i18n/useI18n'

// Header pill ("EN ▾") that opens a short menu of languages.
export default function LanguageSwitch() {
  const { lang, setLang } = useLanguage()
  const t = useT()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const buttonRef = useRef(null)
  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]

  // Close on a click outside or on Escape.
  useEffect(() => {
    if (!open) return undefined
    const onPointer = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const choose = (code) => {
    setLang(code)
    setOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <div className="lang-switch" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className="btn-pill lang-switch-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="langMenu"
        aria-label={`${t.lang.label}: ${current.name}`}
        onClick={() => setOpen((o) => !o)}
      >
        {current.short}
        <span className="lang-switch-caret" aria-hidden="true">
          ▾
        </span>
      </button>
      <div className={`lang-menu${open ? ' open' : ''}`} id="langMenu" role="menu" aria-label={t.lang.label}>
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            type="button"
            role="menuitemradio"
            aria-checked={l.code === lang}
            lang={l.code}
            className="lang-menu-item"
            onClick={() => choose(l.code)}
          >
            <span className="font-mono">{l.short}</span>
            <span>{l.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
