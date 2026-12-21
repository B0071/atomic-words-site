import { useState } from 'react'
import { shopProducts } from '../data/merch'
import { believerPrice, formatPrice } from './pricing'

const SIZES = ['Standard', 'S', 'M', 'L', 'XL']

function ProductCard({ product, discount, onAdd }) {
  const [size, setSize] = useState(SIZES[0])
  const believer = formatPrice(believerPrice(product.price))

  return (
    <div className="card-box">
      <span className="eyebrow-tag">{product.tag}</span>
      <h3 className="mt-8">{product.name}</h3>
      <div className="font-mono mt-6">
        {discount ? (
          <>
            <s>{formatPrice(product.price)}</s> <strong>{believer} (Believer)</strong>
          </>
        ) : (
          <>
            <strong>{formatPrice(product.price)}</strong> <span className="muted-copy">· Believer: {believer}</span>
          </>
        )}
      </div>
      <div className="form-field mt-10">
        <label htmlFor={`size-${product.id}`}>Size / Option</label>
        <select id={`size-${product.id}`} value={size} onChange={(e) => setSize(e.target.value)}>
          {SIZES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <button type="button" className="btn-solid w-full" onClick={() => onAdd(product, size)}>
        Add to cart
      </button>
    </div>
  )
}

export default function ShopView({ hidden, discount, onToggleDiscount, cartCount, onOpenCart, onAdd, onBack }) {
  return (
    <section id="merchShopView" className="section-block" hidden={hidden} aria-label="Atomic Words Merch Shop">
      <div className="container">
        <div className="row-between wrap gap-10">
          <div className="eyebrow-row mb-0">
            <span className="eyebrow-tag">■ SHOP // BRICK OBJECTS</span>
            <span className="mono-label">10 MONOCHROME ITEMS</span>
          </div>
          <div className="row">
            <button type="button" className={`btn-pill${discount ? ' active' : ''}`} aria-pressed={discount} onClick={onToggleDiscount}>
              Apply Believer 15% Off
            </button>
            <button type="button" className="btn-outline" onClick={onOpenCart}>
              Cart ({cartCount})
            </button>
            <button type="button" className="btn-solid" onClick={onBack}>
              ← Back to Page
            </button>
          </div>
        </div>

        <h2 className="mt-14">Believer price saves 15% on every item.</h2>
        <div className="grid-3 mt-20">
          {shopProducts.map((product) => (
            <ProductCard key={product.id} product={product} discount={discount} onAdd={onAdd} />
          ))}
        </div>
        <p className="mono-label mt-20">Shipping worldwide · Free shipping for Believers</p>
      </div>
    </section>
  )
}
