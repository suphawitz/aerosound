import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import { COLORS } from '../data'
import { useStore } from '../store'
import { Tag } from './ui'

export default function ColorDesign() {
  const ref = useRef(null)
  const { color, setColor } = useStore()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  // scrolling through the pinned section cycles the colorways
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (p <= 0 || p >= 1) return
    const idx = Math.min(COLORS.length - 1, Math.floor(p * COLORS.length))
    if (COLORS[idx].id !== color) setColor(COLORS[idx].id)
  })

  const imgX = useTransform(scrollYProgress, [0, 1], ['-8%', '4%'])
  const imgRot = useTransform(scrollYProgress, [0, 1], [-6, 6])
  const line = useTransform(scrollYProgress, [0, 0.2], [0, 1])
  const active = COLORS.find((c) => c.id === color)

  return (
    <section className="colors" ref={ref}>
      <div className="colors__sticky">
        <div className="container colors__inner">
          <Tag>AERO-WAVE-25 · Color Design</Tag>
          <div className="colors__stage">
            <motion.div className="colors__product" style={{ x: imgX, rotate: imgRot }}>
              <img src="/images/hero-product.jpg" alt={`AERO-WAVE-25 in ${active.name}`} loading="lazy" />
              <AnimatePresence>
                <motion.span
                  key={color}
                  className="hero__tint"
                  style={{ background: active.tint }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                />
              </AnimatePresence>
            </motion.div>
            <div className="colors__connector" aria-hidden="true">
              <motion.span className="colors__line" style={{ scaleX: line }} />
              <span className="colors__pulse" />
            </div>
            <ul className="colors__list" aria-label="Colorways">
              {COLORS.map((c) => (
                <li key={c.id}>
                  <button className={`swatch swatch--lg ${color === c.id ? 'is-active' : ''}`} onClick={() => setColor(c.id)} aria-pressed={color === c.id}>
                    <span className="swatch__ring"><span className="swatch__dot" style={{ background: c.hex }} /></span>
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="colors__bottom">
            <p className="colors__copy">
              These colors are chosen to <strong>complement</strong> both the product and the person wearing it — understated, confident, and enduring.
            </p>
            <p className="colors__note"><span className="dot" />Engineered to age gracefully over time.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
