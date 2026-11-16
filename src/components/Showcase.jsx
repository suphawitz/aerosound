import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useStore } from '../store'
import { Waveform } from './ui'

export default function Showcase() {
  const ref = useRef(null)
  const { addToCart } = useStore()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const scale = useTransform(scrollYProgress, [0, 0.6, 1], [0.6, 1.05, 1.15])
  const rotate = useTransform(scrollYProgress, [0, 1], [-18, 8])
  const rotateX = useTransform(scrollYProgress, [0, 1], [35, 0])
  const waveScale = useTransform(scrollYProgress, [0, 0.4], [0.2, 1])
  const waveOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1])
  const ctaOpacity = useTransform(scrollYProgress, [0.6, 0.85], [0, 1])
  const ctaY = useTransform(scrollYProgress, [0.6, 0.85], [40, 0])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.15, 0.45, 0.6], [0, 1, 1, 0])

  return (
    <section className="showcase section--dark" ref={ref}>
      <div className="showcase__sticky">
        <motion.div className="showcase__wave" style={{ scaleY: waveScale, opacity: waveOpacity }}>
          <Waveform count={120} seed={7} className="waveform--hero" />
        </motion.div>
        <motion.p className="showcase__kicker" style={{ opacity: titleOpacity }}>
          Feel every frequency.
        </motion.p>
        <motion.div className="showcase__product" style={{ scale, rotate, rotateX }}>
          <img src="/images/color-product.jpg" alt="AERO-WAVE-25 headphones floating over a sound wave" loading="lazy" />
        </motion.div>
        <motion.div className="showcase__cta" style={{ opacity: ctaOpacity, y: ctaY }}>
          <p>Ready to hear the difference?</p>
          <button className="btn btn--light btn--xl" onClick={() => addToCart()}>
            <span className="roll" data-text="Order Yours Now"><span>Order Yours Now</span></span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
