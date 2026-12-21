import { useState } from 'react'
import { believerPrice, formatPrice } from './pricing'
import { fill } from '../i18n/format'
import { useContent, useT } from '../i18n/useI18n'

// 'standard' is shown translated; letter sizes are the same everywhere.
const SIZES = ['standard', 'S', 'M', 'L', 'XL']

function ProductCard({ product, discount, onAdd }) {
  const t = useT().shop
  const [size, setSize] = useState(SIZES[0])
  const believer = formatPrice(believerPrice(product.price))

  return (
    <div className="card-box">
      <span className="eyebrow-tag">{product.tag}</span>
      <h3 className="mt-8">{product.name}</h3>
      <div className="font-mono mt-6">
        {discount ? (
          <>
            <s>{formatPrice(product.price)}</s> <strong>{fill(t.believerTag, { price: believer })}</strong>
          </>
        ) : (
          <>
            <strong>{formatPrice(product.price)}</strong> <span className="muted-copy">{fill(t.believerPrice, { price: believer })}</span>
          </>
        )}
      </div>
      <div className="form-field mt-10">
        <label htmlFor={`size-${product.id}`}>{t.size}</label>
        <select id={`size-${product.id}`} value={size} onChange={(e) => setSize(e.target.value)}>
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s === 'standard' ? t.standard : s}
            </option>
          ))}
        </select>
      </div>
      <button type="button" className="btn-solid w-full" onClick={() => onAdd(product, size)}>
        {t.add}
      </button>
    </div>
  )
}

export default function ShopView({ hidden, discount, onToggleDiscount, cartCount, onOpenCart, onAdd, onBack }) {
  const t = useT().shop
  const { shopProducts } = useContent()
  return (
    <section id="merchShopView" className="section-block" hidden={hidden} aria-label={t.region}>
      <div className="container">
        <div className="row-between wrap gap-10">
          <div className="eyebrow-row mb-0">
            <span className="eyebrow-tag">■ {t.eyebrow}</span>
            <span className="mono-label">{t.label}</span>
          </div>
          <div className="row">
            <button type="button" className={`btn-pill${discount ? ' active' : ''}`} aria-pressed={discount} onClick={onToggleDiscount}>
              {t.discount}
            </button>
            <button type="button" className="btn-outline" onClick={onOpenCart}>
              {fill(t.cart, { n: cartCount })}
            </button>
            <button type="button" className="btn-solid" onClick={onBack}>
              {t.back}
            </button>
          </div>
        </div>

        <h2 className="mt-14">{t.title}</h2>
        <div className="grid-3 mt-20">
          {shopProducts.map((product) => (
            <ProductCard key={product.id} product={product} discount={discount} onAdd={onAdd} />
          ))}
        </div>
        <p className="mono-label mt-20">{t.shipping}</p>
      </div>
    </section>
  )
}
