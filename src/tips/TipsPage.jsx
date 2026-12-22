import { useEffect, useState } from 'react'
import BrickLogo from '../components/BrickLogo'
import LanguageSwitch from '../layout/LanguageSwitch'
import ThemeSwitch from '../layout/ThemeSwitch'
import Footer from '../layout/Footer'
import TipCard from './TipCard'
import { forLanguage, useTips } from './useTips'
import { useLanguage, useT } from '../i18n/useI18n'
import { CHANNEL_URL, botLinkProps } from '../links'

const HOME = import.meta.env.BASE_URL

// The /tips/ page: every Tips post from the Telegram channel, newest first.
export default function TipsPage() {
  const ui = useT()
  const t = ui.tips
  const { lang } = useLanguage()
  const { status, tips } = useTips()
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  // The list arrives after the first paint, so jump to a linked tip once it exists.
  useEffect(() => {
    if (status !== 'ready' || !window.location.hash) return
    document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView()
  }, [status])

  const shown = forLanguage(tips, lang)

  return (
    <>
      <header className="site-nav" role="banner">
        <div className="nav-inner">
          <a href={HOME} className="brand-mark" aria-label={ui.nav.home}>
            <BrickLogo />
            <span className="brand-wordmark">
              Atomic <span className="brand-badge">WORDS</span>
            </span>
          </a>
          <div className="nav-controls">
            <ThemeSwitch theme={theme} onChange={setTheme} />
            <LanguageSwitch />
            <a {...botLinkProps} className="btn-solid tips-start">
              {ui.nav.start}
            </a>
          </div>
        </div>
      </header>

      <main className="section-block tips-page">
        <div className="container">
          <a className="mono-label tips-back" href={HOME}>
            {t.back}
          </a>
          <div className="eyebrow-row mt-18">
            <span className="eyebrow-tag">■ {t.eyebrow}</span>
            <span className="mono-label">{t.label}</span>
          </div>
          <h1 className="tips-heading">{t.pageHeading}</h1>
          <p className="lead-copy">{t.pageLead}</p>
          {CHANNEL_URL && (
            <a className="btn-outline mt-10" href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">
              {t.follow}
            </a>
          )}

          <div className="tips-list mt-18" aria-busy={status === 'loading'}>
            {status === 'loading' && <p className="muted-copy">{t.loading}</p>}
            {status === 'error' && <p className="muted-copy">{t.error}</p>}
            {status === 'ready' && shown.length === 0 && <p className="muted-copy">{t.empty}</p>}
            {status === 'ready' && shown.map((tip) => <TipCard key={tip.id} tip={tip} />)}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
