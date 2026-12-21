import { useState } from 'react'
import BrickLogo from '../components/BrickLogo'
import LanguageSwitch from './LanguageSwitch'
import { useT } from '../i18n/useI18n'
import { botLinkProps } from '../links'

// [href, key into the nav strings]
const PRIMARY_LINKS = [
  ['#problem', 'problem'],
  ['#how-it-works', 'method'],
  ['#personas', 'forYou'],
  ['#health-xray', 'xray'],
  ['#pricing', 'pricing'],
  ['#comparison', 'compare'],
]

const MORE_LINKS_BEFORE_SHOP = [
  ['#fit-check', 'fitCheck'],
  ['#testimonials', 'testimonials'],
  ['#switching', 'switching'],
  ['#essays-drills', 'essays'],
  ['#merch-teaser', 'merch'],
]
const MORE_LINKS_AFTER_SHOP = [
  ['#talk-to-us', 'talk'],
  ['#faq', 'faq'],
]

const DRAWER_LINKS_BEFORE_SHOP = [
  ['#problem', 'problem'],
  ['#how-it-works', 'method'],
  ['#personas', 'forYou'],
  ['#fit-check', 'fitCheck'],
  ['#health-xray', 'xray'],
  ['#pricing', 'pricing'],
  ['#testimonials', 'testimonials'],
  ['#comparison', 'compare'],
  ['#switching', 'switching'],
  ['#essays-drills', 'essays'],
  ['#merch-teaser', 'merchTeaser'],
]
const DRAWER_LINKS_AFTER_SHOP = [
  ['#talk-to-us', 'talkDrawer'],
  ['#faq', 'faq'],
  ['#final-cta', 'startFree'],
]

export default function SiteNav({ theme, onToggleTheme, onOpenShop }) {
  const t = useT().nav
  const [moreOpen, setMoreOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const closeMore = () => setMoreOpen(false)
  const closeDrawer = () => setDrawerOpen(false)

  const moreLink = ([href, key]) => (
    <a key={href} href={href} className="nav-more-item" role="menuitem" onClick={closeMore}>
      {t[key]}
    </a>
  )
  const drawerLink = ([href, key]) => (
    <a key={href} href={href} onClick={closeDrawer}>
      {t[key]}
    </a>
  )

  return (
    <header className="site-nav" role="banner">
      <div className="nav-inner">
        <a href="#top" className="brand-mark" aria-label={t.home}>
          <BrickLogo />
          <span className="brand-wordmark">
            Atomic <span className="brand-badge">WORDS</span>
          </span>
        </a>

        <nav className="nav-links" aria-label={t.primary}>
          {PRIMARY_LINKS.map(([href, key]) => (
            <a key={href} href={href} className="nav-link">
              {t[key]}
            </a>
          ))}
          <div className="nav-more-wrap">
            <button
              type="button"
              className="nav-link"
              aria-expanded={moreOpen}
              aria-controls="moreNavMenu"
              onClick={() => setMoreOpen((open) => !open)}
            >
              {t.more}
            </button>
            <div className={`nav-more-menu${moreOpen ? ' open' : ''}`} id="moreNavMenu" role="menu">
              {MORE_LINKS_BEFORE_SHOP.map(moreLink)}
              <button
                type="button"
                className="nav-more-item"
                role="menuitem"
                onClick={() => {
                  closeMore()
                  onOpenShop()
                }}
              >
                {t.openShop}
              </button>
              {MORE_LINKS_AFTER_SHOP.map(moreLink)}
            </div>
          </div>
          <a {...botLinkProps} className="btn-solid">
            {t.start}
          </a>
        </nav>

        <div className="nav-controls">
          {/* On/off switch: on = dark mode. */}
          <button
            type="button"
            role="switch"
            className="theme-switch"
            aria-checked={theme === 'dark'}
            aria-label={t.darkMode}
            onClick={onToggleTheme}
          >
            <span className="theme-switch-label" aria-hidden="true">
              {t.dark}
            </span>
            <span className="theme-switch-track" aria-hidden="true">
              <span className="theme-switch-knob" />
            </span>
          </button>
          <LanguageSwitch />
          <button
            type="button"
            className="hamburger-btn"
            aria-expanded={drawerOpen}
            aria-controls="mobileDrawer"
            aria-label={t.openMenu}
            onClick={() => setDrawerOpen((open) => !open)}
          >
            ☰
          </button>
        </div>
      </div>

      <div className={`mobile-drawer${drawerOpen ? ' open' : ''}`} id="mobileDrawer">
        {DRAWER_LINKS_BEFORE_SHOP.map(drawerLink)}
        <button
          type="button"
          className="drawer-link"
          onClick={() => {
            closeDrawer()
            onOpenShop()
          }}
        >
          {t.shopDrawer}
        </button>
        {DRAWER_LINKS_AFTER_SHOP.map(drawerLink)}
      </div>
    </header>
  )
}
