const LINKS = [
  ['#faq', 'Privacy'],
  ['#faq', 'Terms'],
  ['#pricing', 'Refunds'],
  ['#talk-to-us', 'Contact'],
  ['#roadmap', 'Roadmap'],
]

const LANGUAGES = ['en', 'uz', 'ru', 'es', 'de']

export default function Footer() {
  return (
    <footer className="section-block site-footer">
      <div className="container">
        <p className="mono-label footer-note">
          Methodology note: Spaced recall intervals and active retrieval follow forgetting-curve research
          (Ebbinghaus; Cepeda et al. 2006; Roediger &amp; Karpicke 2006). All learner figures, metrics, and
          prices in this vision mockup are sample data.
        </p>

        <div className="footer-bar">
          <div className="footer-links">
            {LINKS.map(([href, label]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>

          <div className="row">
            <label htmlFor="footerLangSelect" className="mono-label">
              LANG:
            </label>
            <select id="footerLangSelect" className="footer-lang" defaultValue="en">
              {LANGUAGES.map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </footer>
  )
}
