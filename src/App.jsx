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
  const [preview, setPreview] = useState('desktop')
  const [talkTab, setTalkTab] = useState('import')
  const [shopOpen, setShopOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState([])
  const [believerDiscount, setBelieverDiscount] = useState(false)

  // The stylesheet keys theme and the 390px preview off attributes on <html>.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  useEffect(() => {
    document.documentElement.dataset.preview = preview
  }, [preview])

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

      <div className="viewport-outer">
        <div className="viewport-frame">
          <SiteNav
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            preview={preview}
            onPreviewChange={setPreview}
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
            <Personas />
            <FitCheck />
            <HealthXray />
            <Pricing />
            <Testimonials />
            <Comparison onRequestComparison={() => openTalkTab('compare')} />
            <Switching onRequestImport={() => openTalkTab('import')} />
            <EssaysDrills />
            <MerchTeaser onOpenShop={openShop} />
            <TalkToUs tab={talkTab} onTabChange={setTalkTab} preview={preview} />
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
        </div>
      </div>
    </>
  )
}
