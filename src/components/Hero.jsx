import { useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { COLORS, HERO_SPECS } from '../data'
import { useStore } from '../store'
import { EASE, SplitHeading } from './ui'

const fade = (d) => ({
  initial: { opacity: 0, y: 20 },
  transition: { duration: 0.9, ease: EASE, delay: d },
})

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { color, setColor, addToCart } = useStore()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const imgRot = useTransform(scrollYProgress, [0, 1], [0, -14])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const titleX = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const tint = COLORS.find((c) => c.id === color).tint
  const on = ready ? { opacity: 1, y: 0 } : undefined

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="container hero__grid">
        <motion.p className="hero__est" {...fade(0.1)} animate={on}>
          <span className="dot" />EST. 2022 — Berlin, Germany
        </motion.p>

        <motion.ul className="hero__swatches" {...fade(0.2)} animate={on} aria-label="Choose a color">
          {COLORS.map((c) => (
            <li key={c.id}>
              <button className={`swatch ${color === c.id ? 'is-active' : ''}`} onClick={() => setColor(c.id)} aria-pressed={color === c.id}>
                <span className="swatch__ring"><span className="swatch__dot" style={{ background: c.hex }} /></span>
                — {c.name}
              </button>
            </li>
          ))}
        </motion.ul>

        <ul className="hero__specs">
          {HERO_SPECS.map((s, i) => (
            <motion.li key={s} {...fade(0.3 + i * 0.07)} animate={on}>
              <span className="dot" />{s}
            </motion.li>
          ))}
        </ul>

        <motion.div className="hero__title" style={{ x: titleX }}>
          <SplitHeading as="h1" text="highsenses" className="hero__h1" play={ready} delay={0.15} />
          <motion.p
            className="hero__model"
            initial={{ opacity: 0, x: 40 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: 0.6 }}
          >
            AERO-WAVE-25
          </motion.p>
        </motion.div>

        <motion.div className="hero__product" style={{ y: imgY, rotate: imgRot, scale: imgScale }}>
          <motion.div
            className="hero__product-inner"
            initial={{ opacity: 0, x: 140, rotate: 10 }}
            animate={ready ? { opacity: 1, x: 0, rotate: 0 } : undefined}
            transition={{ duration: 1.5, ease: EASE, delay: 0.2 }}
          >
            <img src="/images/hero-product.jpg" alt="AERO-WAVE-25 wireless headphones in the selected color" fetchpriority="high" />
            <AnimatePresence>
              <motion.span
                key={color}
                className="hero__tint"
                style={{ background: tint }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              />
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <motion.blockquote className="hero__quote" {...fade(0.7)} animate={on}>
          <p>“Great sound isn’t only heard — <strong>great sound is felt.</strong>”</p>
          <footer>
            <img src="/images/avatar-4.jpg" alt="" width="40" height="40" />
            <span><b>Michael Hansen</b><br />Founder AeroSound®</span>
          </footer>
        </motion.blockquote>

        <motion.p className="hero__lead" {...fade(0.8)} animate={on}>
          Premium wireless headphones engineered for <strong>pure immersion.</strong>
        </motion.p>

        <motion.div className="hero__cta" {...fade(0.9)} animate={on}>
          <p>Ready to hear the difference?</p>
          <button className="btn btn--dark btn--xl" onClick={() => addToCart()}>
            <span className="roll" data-text="Order Yours Now"><span>Order Yours Now</span></span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
