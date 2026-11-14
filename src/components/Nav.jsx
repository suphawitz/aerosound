import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'framer-motion'
import { Logo, EASE } from './ui'
import { useStore } from '../store'

const LINKS = [
  ['Story', '#story'],
  ['Specs', '#specs'],
  ['Blog', '#blog'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const { count, setCartOpen, addToCart } = useStore()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 400 && !menu)
    setScrolled(y > 20)
  })

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div className="nav__inner">
        <Logo />
        <nav className="nav__links" aria-label="Primary">
          {LINKS.map(([l, h]) => (
            <a key={l} href={h} className="nav__link">
              <span className="roll" data-text={l}><span>{l}</span></span>
            </a>
          ))}
          <button className="nav__cart" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${count} items`}>
            Cart
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.3" fill="currentColor" />
              <circle cx="17" cy="20" r="1.3" fill="currentColor" />
            </svg>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={count} className="nav__badge" initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.3, opacity: 0 }}>
                {count}
              </motion.span>
            </AnimatePresence>
          </button>
          <button className="btn btn--dark btn--sm" onClick={() => addToCart()}>
            <span className="roll" data-text="Buy"><span>Buy</span></span>
          </button>
        </nav>
        <button className={`nav__burger ${menu ? 'is-open' : ''}`} aria-expanded={menu} aria-label="Toggle menu" onClick={() => setMenu((m) => !m)}>
          <span /><span />
        </button>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.div className="nav__mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3, ease: EASE }}>
            {LINKS.map(([l, h], i) => (
              <motion.a key={l} href={h} onClick={() => setMenu(false)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                {l}
              </motion.a>
            ))}
            <button className="btn btn--dark" onClick={() => { setMenu(false); setCartOpen(true) }}>Cart ({count})</button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
