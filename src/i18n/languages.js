// Languages the site is translated into. `short` is shown on the switch.
export const LANGUAGES = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'uz', short: 'UZ', name: 'Oʻzbekcha' },
  { code: 'ru', short: 'RU', name: 'Русский' },
]

export const DEFAULT_LANG = 'en'
export const STORAGE_KEY = 'aw-lang'

const isSupported = (code) => LANGUAGES.some((l) => l.code === code)

// First visit: a ?lang= link wins, then a saved choice, then the browser's
// own languages, then English.
export function initialLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isSupported(fromUrl)) return fromUrl
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isSupported(saved)) return saved
  } catch {
    // Storage can be blocked (private mode); fall through.
  }
  for (const tag of navigator.languages || [navigator.language]) {
    const code = String(tag || '').slice(0, 2).toLowerCase()
    if (isSupported(code)) return code
  }
  return DEFAULT_LANG
}
