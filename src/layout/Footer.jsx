import { LANGUAGES } from '../i18n/languages'
import { useLanguage, useT } from '../i18n/useI18n'

const LINKS = [
  ['#faq', 'privacy'],
  ['#faq', 'terms'],
  ['#pricing', 'refunds'],
  ['#talk-to-us', 'contact'],
  ['#roadmap', 'roadmap'],
]

export default function Footer() {
  const { lang, setLang } = useLanguage()
  const t = useT()

  return (
    <footer className="section-block site-footer">
      <div className="container">
        <p className="mono-label footer-note">{t.footer.note}</p>

        <div className="footer-bar">
          <div className="footer-links">
            {LINKS.map(([href, key]) => (
              <a key={key} href={href}>
                {t.footer[key]}
              </a>
            ))}
          </div>

          <div className="row">
            <label htmlFor="footerLangSelect" className="mono-label">
              {t.lang.footerLabel}
            </label>
            <select id="footerLangSelect" className="footer-lang" value={lang} onChange={(e) => setLang(e.target.value)}>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.short} · {l.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </footer>
  )
}
