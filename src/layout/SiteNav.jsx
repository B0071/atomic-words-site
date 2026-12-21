import { useState } from 'react'
import BrickLogo from '../components/BrickLogo'

const PRIMARY_LINKS = [
  ['#problem', 'Problem'],
  ['#how-it-works', 'Method'],
  ['#personas', 'Is it for you?'],
  ['#health-xray', 'Health X-Ray'],
  ['#pricing', 'Pricing'],
  ['#comparison', 'Compare'],
]

const MORE_LINKS_BEFORE_SHOP = [
  ['#fit-check', 'Honest Fit Check'],
  ['#testimonials', 'Testimonials'],
  ['#switching', 'Switching & Import'],
  ['#essays-drills', 'Essays & Drills'],
  ['#merch-teaser', 'Merch & Shop'],
]
const MORE_LINKS_AFTER_SHOP = [
  ['#talk-to-us', 'Talk To Us & Roadmap'],
  ['#faq', 'FAQ'],
]

const DRAWER_LINKS_BEFORE_SHOP = [
  ['#problem', 'Problem'],
  ['#how-it-works', 'Method'],
  ['#personas', 'Is it for you?'],
  ['#fit-check', 'Honest Fit Check'],
  ['#health-xray', 'Health X-Ray'],
  ['#pricing', 'Pricing'],
  ['#testimonials', 'Testimonials'],
  ['#comparison', 'Compare'],
  ['#switching', 'Switching & Import'],
  ['#essays-drills', 'Essays & Drills'],
  ['#merch-teaser', 'Merch Teaser'],
]
const DRAWER_LINKS_AFTER_SHOP = [
  ['#talk-to-us', 'Talk To Us & Idea Board'],
  ['#faq', 'FAQ'],
  ['#final-cta', 'Start Free →'],
]

export default function SiteNav({ theme, onToggleTheme, preview, onPreviewChange, onOpenShop }) {
  const [moreOpen, setMoreOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const closeMore = () => setMoreOpen(false)
  const closeDrawer = () => setDrawerOpen(false)

  const moreLink = ([href, label]) => (
    <a key={href} href={href} className="nav-more-item" role="menuitem" onClick={closeMore}>
      {label}
    </a>
  )
  const drawerLink = ([href, label]) => (
    <a key={href} href={href} onClick={closeDrawer}>
      {label}
    </a>
  )

  return (
    <header className="site-nav" role="banner">
      <div className="nav-inner">
        <a href="#top" className="brand-mark" aria-label="Atomic Words Home">
          <BrickLogo />
          <span className="brand-wordmark">
            Atomic <span className="brand-badge">WORDS</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {PRIMARY_LINKS.map(([href, label]) => (
            <a key={href} href={href} className="nav-link">
              {label}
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
              More ▾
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
                Open Merch Shop
              </button>
              {MORE_LINKS_AFTER_SHOP.map(moreLink)}
            </div>
          </div>
          <a href="#final-cta" className="btn-solid">
            Start
          </a>
        </nav>

        <div className="nav-controls">
          <button
            type="button"
            className="btn-pill nav-preview-btn"
            aria-pressed={preview === 'desktop'}
            title="Desktop preview"
            onClick={() => onPreviewChange('desktop')}
          >
            Desktop
          </button>
          <button
            type="button"
            className="btn-pill nav-preview-btn"
            aria-pressed={preview === 'mobile'}
            title="390px Mobile preview"
            onClick={() => onPreviewChange('mobile')}
          >
            390px
          </button>
          <button
            type="button"
            className="btn-pill"
            aria-pressed={theme === 'dark'}
            aria-label="Toggle dark or light mode"
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button
            type="button"
            className="hamburger-btn"
            aria-expanded={drawerOpen}
            aria-controls="mobileDrawer"
            aria-label="Open menu"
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
          Merch Shop (10 Items) →
        </button>
        {DRAWER_LINKS_AFTER_SHOP.map(drawerLink)}
      </div>
    </header>
  )
}
