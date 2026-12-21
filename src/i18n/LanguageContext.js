import { createContext } from 'react'
import { DEFAULT_LANG } from './languages'

export const LanguageContext = createContext({ lang: DEFAULT_LANG, setLang: () => {} })
