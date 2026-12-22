import { useCallback, useEffect, useState } from 'react'
import ScrollProgress from './layout/ScrollProgress'
import SiteNav from './layout/SiteNav'
import Footer from './layout/Footer'
import StickyMobileCta from './layout/StickyMobileCta'
import Hero from './sections/Hero'
import HowItWorks from './sections/HowItWorks'
import BrickDemo from './sections/BrickDemo'
import ForgettingCurve from './sections/ForgettingCurve'
import SpokenGap from './sections/SpokenGap'
import WhyABrick from './sections/WhyABrick'
import CollocationLab from './sections/CollocationLab'
import LatestTips from './sections/LatestTips'
import Personas from './sections/Personas'
import FitCheck from './sections/FitCheck'
import HealthXray from './sections/HealthXray'
import Pricing from './sections/Pricing'
import Testimonials from './sections/Testimonials'
import Comparison from './sections/Comparison'
import Switching from './sections/Switching'
import EssaysDrills from './sections/EssaysDrills'
import MerchTeaser from './sections/MerchTeaser'
import TalkToUs from './sections/TalkToUs'
import Faq from './sections/Faq'
import FinalCta from './sections/FinalCta'
import ShopView from './shop/ShopView'
import CartDrawer from './shop/CartDrawer'

export default function App() {
  const [theme, setTheme] = useState('light')
  const [talkTab, setTalkTab] = useState('import')
  const [shopOpen, setShopOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState([])
  const [believerDiscount, setBelieverDiscount] = useState(false)

  // The stylesheet keys dark and reader modes off the data-theme attribute on <html>.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const openTalkTab = useCallback((tab) => {
    setTalkTab(tab)
    document.getElementById('talk-to-us')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const openShop = useCallback(() => {
    setShopOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const addToCart = (product, size) => {
    setCart((prev) => [...prev, { ...product, size, key: `${product.id}-${Date.now()}-${prev.length}` }])
    setCartOpen(true)
  }

  return (
    <>
      <ScrollProgress />

      <SiteNav
        theme={theme}
        onThemeChange={setTheme}
        onOpenShop={openShop}
      />

      {/* The landing page stays mounted while the shop is open, so
          quiz answers, form input and so on survive a visit to the shop. */}
      <main id="landingView" hidden={shopOpen}>
        <Hero />
        <HowItWorks />
        <BrickDemo />
        <ForgettingCurve />
        <SpokenGap />
        <WhyABrick />
        <CollocationLab />
        <LatestTips />
        <Personas />
        <FitCheck />
        <HealthXray />
        <Pricing />
        <Testimonials />
        <Comparison onRequestComparison={() => openTalkTab('compare')} />
        <Switching onRequestImport={() => openTalkTab('import')} />
        <EssaysDrills />
        <MerchTeaser onOpenShop={openShop} />
        <TalkToUs tab={talkTab} onTabChange={setTalkTab} />
        <Faq />
        <FinalCta />
      </main>

      <ShopView
        hidden={!shopOpen}
        discount={believerDiscount}
        onToggleDiscount={() => setBelieverDiscount((d) => !d)}
        cartCount={cart.length}
        onOpenCart={() => setCartOpen(true)}
        onAdd={addToCart}
        onBack={() => setShopOpen(false)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        discount={believerDiscount}
        onClose={() => setCartOpen(false)}
        onRemove={(idx) => setCart((prev) => prev.filter((_, i) => i !== idx))}
      />

      <Footer />
      <StickyMobileCta />
    </>
  )
}
