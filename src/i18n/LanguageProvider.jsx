import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './LanguageContext'
import { STORAGE_KEY, initialLanguage } from './languages'
import { UI } from './strings'

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage)

  // Keep <html lang>, the tab title and the meta description in step,
  // and remember the choice for the next visit.
  useEffect(() => {
    const meta = UI[lang].meta
    document.documentElement.lang = lang
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
