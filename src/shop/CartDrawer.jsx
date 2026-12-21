import { useState } from 'react'
import { believerPrice, formatPrice } from './pricing'
import { useContent, useT } from '../i18n/useI18n'

export default function CartDrawer({ open, items, discount, onClose, onRemove }) {
  const all = useT()
  const t = all.cart
  const { shopProducts } = useContent()
  // Items keep their product id; the name follows the current language.
  const nameOf = (item) => shopProducts.find((p) => p.id === item.id)?.name || item.name
  const [ordered, setOrdered] = useState(false)
  const unitPrice = (item) => (discount ? believerPrice(item.price) : item.price)
  const total = items.reduce((sum, item) => sum + unitPrice(item), 0)

  return (
    <aside className={`cart-drawer${open ? ' open' : ''}`} aria-label={t.region}>
      <div>
        <div className="row-between cart-head">
          <h3>{t.title}</h3>
          <button type="button" className="btn-pill" onClick={onClose}>
            {t.close}
          </button>
        </div>
        <div className="mt-14">
          {items.length === 0 ? (
            <p className="muted-copy">{t.empty}</p>
          ) : (
            items.map((item, idx) => (
              <div key={item.key} className="card-flat row-between cart-item">
                <div>
                  <strong>{nameOf(item)}</strong>{' '}
                  <span className="mono-label">({item.size === 'standard' ? all.shop.standard : item.size})</span>
                  <div className="mono-label">{formatPrice(unitPrice(item))}</div>
                </div>
                <button type="button" className="btn-pill" onClick={() => onRemove(idx)}>
                  {t.remove}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="cart-foot">
        <div className="cart-total">
          <span>{t.total}</span>
          <span>{formatPrice(total)}</span>
        </div>
        <p className="mono-label mt-4">{t.shipping}</p>
        <button
          type="button"
          className="btn-solid w-full mt-10"
          onClick={() => setOrdered(true)}
        >
          {t.order}
        </button>
        <div aria-live="polite" className="mono-label mt-8">
          {ordered && t.ordered}
        </div>
      </div>
    </aside>
  )
}
