import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { COLORS, PRODUCT } from '../data'
import { useStore } from '../store'
import { EASE } from './ui'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, total, count, color, addToCart } = useStore()
  const [checkedOut, setCheckedOut] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!cartOpen) return
    setCheckedOut(false)
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && setCartOpen(false)
    window.addEventListener('keydown', onKey)
    window.__lenis?.stop()
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      window.__lenis?.start()
      document.body.style.overflow = ''
    }
  }, [cartOpen, setCartOpen])

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div className="scrim" onClick={() => setCartOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            className="cart"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="cart__head">
              <h2>Your Cart <span>({count})</span></h2>
              <button ref={closeRef} className="circle-btn circle-btn--dark" onClick={() => setCartOpen(false)} aria-label="Close cart">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
            </div>

            <div className="cart__body">
              {checkedOut ? (
                <motion.div className="cart__empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="cart__ok">Order preview ready ✓</p>
                  <p className="muted">This is a front-end demo — checkout will connect to a backend later.</p>
                </motion.div>
              ) : cart.length === 0 ? (
                <div className="cart__empty">
                  <p>Your cart is empty.</p>
                  <button className="btn btn--dark" onClick={() => addToCart(color)}>Add AERO-WAVE-25</button>
                </div>
              ) : (
                <ul className="cart__items">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => {
                      const c = COLORS.find((x) => x.id === item.color)
                      return (
                        <motion.li key={item.color} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.35, ease: EASE }} className="cart-item">
                          <div className="cart-item__img">
                            <img src={PRODUCT.image} alt="" />
                            <span className="hero__tint" style={{ background: c.tint }} />
                          </div>
                          <div className="cart-item__info">
                            <b>{PRODUCT.name}</b>
                            <span className="cart-item__color"><i style={{ background: c.hex }} />{c.name}</span>
                            <div className="qty">
                              <button onClick={() => setQty(item.color, item.qty - 1)} aria-label={`Decrease ${c.name} quantity`}>−</button>
                              <span aria-live="polite">{item.qty}</span>
                              <button onClick={() => setQty(item.color, item.qty + 1)} aria-label={`Increase ${c.name} quantity`}>+</button>
                            </div>
                          </div>
                          <span className="cart-item__price">€{PRODUCT.price * item.qty}</span>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {!checkedOut && cart.length > 0 && (
              <div className="cart__foot">
                <div className="cart__row"><span>Subtotal</span><b>€{total}</b></div>
                <div className="cart__row muted"><span>Shipping</span><span>Free</span></div>
                <button className="btn btn--dark btn--block" onClick={() => setCheckedOut(true)}>Checkout</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
