import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import { HIGHLIGHTS } from '../data'
import { Tag, SplitHeading, EASE } from './ui'

export default function Highlights() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(HIGHLIGHTS.length - 1, Math.max(0, Math.floor(p * HIGHLIGHTS.length))))
  })

  // product "turntable": enters from the right, rotates and settles
  const rotate = useTransform(scrollYProgress, [0, 1], [-28, 18])
  const x = useTransform(scrollYProgress, [0, 0.25, 1], ['30%', '0%', '-4%'])
  const scale = useTransform(scrollYProgress, [0, 0.3, 1], [0.8, 1, 1.08])
  const rotY = useTransform(scrollYProgress, [0, 1], [-25, 25])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section className="highlights" ref={ref} style={{ height: `${HIGHLIGHTS.length * 70 + 60}vh` }}>
      <div className="highlights__sticky">
        <div className="container highlights__grid">
          <div className="highlights__left">
            <Tag>Highlights</Tag>
            <SplitHeading text={'Designed to\nReveal More'} className="h-xl" />
            <ol className="hl-list">
              {HIGHLIGHTS.map((h, i) => (
                <li key={h.title} className={`hl ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}>
                  <span className="hl__num">0{i + 1}</span>
                  <h3 className="hl__title">{h.title}</h3>
                  <AnimatePresence initial={false}>
                    {i === active && (
                      <motion.p
                        className="hl__text"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        {h.text}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ol>
            <div className="hl-progress" aria-hidden="true"><motion.span style={{ width: bar }} /></div>
          </div>
          <div className="highlights__stage">
            <motion.div className="highlights__product" style={{ rotate, x, scale, rotateY: rotY }}>
              <img src="/images/product-cable.jpg" alt="AERO-WAVE-25 headphones rotating" loading="lazy" />
            </motion.div>
            <div className="highlights__ring" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
