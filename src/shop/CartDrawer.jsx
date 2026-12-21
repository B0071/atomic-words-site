import { useState } from 'react'
import { believerPrice, formatPrice } from './pricing'

export default function CartDrawer({ open, items, discount, onClose, onRemove }) {
  const [checkoutMsg, setCheckoutMsg] = useState('')
  const unitPrice = (item) => (discount ? believerPrice(item.price) : item.price)
  const total = items.reduce((sum, item) => sum + unitPrice(item), 0)

  return (
    <aside className={`cart-drawer${open ? ' open' : ''}`} aria-label="Shopping cart drawer">
      <div>
        <div className="row-between cart-head">
          <h3>Your Brick Cart</h3>
          <button type="button" className="btn-pill" onClick={onClose}>
            Close ✕
          </button>
        </div>
        <div className="mt-14">
          {items.length === 0 ? (
            <p className="muted-copy">Your cart is empty.</p>
          ) : (
            items.map((item, idx) => (
              <div key={item.key} className="card-flat row-between cart-item">
                <div>
                  <strong>{item.name}</strong> <span className="mono-label">({item.size})</span>
                  <div className="mono-label">{formatPrice(unitPrice(item))}</div>
                </div>
                <button type="button" className="btn-pill" onClick={() => onRemove(idx)}>
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="cart-foot">
        <div className="cart-total">
          <span>TOTAL</span>
          <span>{formatPrice(total)}</span>
        </div>
        <p className="mono-label mt-4">Standard shipping or Free shipping for Believers.</p>
        <button
          type="button"
          className="btn-solid w-full mt-10"
          onClick={() => setCheckoutMsg('Mock order recorded (#AW-MOCK-01). No real charge.')}
        >
          Place Mock Order
        </button>
        <div aria-live="polite" className="mono-label mt-8">
          {checkoutMsg}
        </div>
      </div>
    </aside>
  )
}
