import { useT } from '../i18n/useI18n'

const LINKS = [
  ['#faq', 'privacy'],
  ['#faq', 'terms'],
  ['#pricing', 'refunds'],
  ['#talk-to-us', 'contact'],
  ['#roadmap', 'roadmap'],
]

export default function Footer() {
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
        </div>
      </div>
    </footer>
  )
}
