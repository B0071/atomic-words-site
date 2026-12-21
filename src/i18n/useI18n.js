import { useContext } from 'react'
import { LanguageContext } from './LanguageContext'
import { CONTENT, UI } from './strings'

export const useLanguage = () => useContext(LanguageContext)

// Interface strings for the current language.
export function useT() {
  const { lang } = useContext(LanguageContext)
  return UI[lang] || UI.en
}

// Section content for the current language.
export function useContent() {
  const { lang } = useContext(LanguageContext)
  return CONTENT[lang] || CONTENT.en
}
