import { LANGUAGES } from '../i18n/languages'
import { useLanguage, useT } from '../i18n/useI18n'

// Header language picker in the style of a select box: the closed box shows
// only the short code ("EN ⇕") to stay compact, and the browser's own list
// opens with the full names ("EN · English"). The real <select> sits on top,
// invisible, so it keeps native keyboard and phone behaviour.
export default function LanguageSwitch() {
  const { lang, setLang } = useLanguage()
  const t = useT()
  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]

  return (
    <div className="lang-select">
      <span className="lang-select-code" aria-hidden="true">
        {current.short}
      </span>
      <svg className="lang-select-arrows" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true">
        <path d="M1 4.5 L4 1.5 L7 4.5 M1 7.5 L4 10.5 L7 7.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <select id="langSelect" aria-label={t.lang.label} value={lang} onChange={(e) => setLang(e.target.value)}>
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>
            {l.short} · {l.name}
          </option>
        ))}
      </select>
    </div>
  )
}
