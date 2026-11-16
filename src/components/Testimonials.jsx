import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TESTIMONIALS } from '../data'
import { Tag, SplitHeading, EASE } from './ui'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)
  const n = TESTIMONIALS.length
  const go = (d) => { setDir(d); setI((v) => (v + d + n) % n) }

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => go(1), 6000)
    return () => clearInterval(t)
  }, [paused, i])

  const t = TESTIMONIALS[i]

  return (
    <section className="testimonials section--dark" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="rings" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((r) => <span key={r} style={{ '--r': r }} />)}
      </div>
      <div className="container testimonials__inner">
        <div className="testimonials__head">
          <Tag light>Inspired by Our Listeners</Tag>
          <SplitHeading text={'Not Just Heard.\nRecognized.'} className="h-xl" />
        </div>

        <div className="testimonials__quote" aria-live="polite">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.blockquote
              key={i}
              custom={dir}
              initial={{ opacity: 0, y: 30 * dir, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30 * dir, filter: 'blur(8px)' }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p>“{t.quote}”</p>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="testimonials__foot">
          <p className="testimonials__sub">Validated by <strong>the artists, makers, and audiences</strong> we design for.</p>
          <div className="people">
            {TESTIMONIALS.map((p, idx) => (
              <button
                key={p.name}
                className={`person ${idx === i ? 'is-active' : ''}`}
                onClick={() => { setDir(idx > i ? 1 : -1); setI(idx) }}
                aria-label={`Show review by ${p.name}`}
                aria-pressed={idx === i}
              >
                <span className="person__img"><img src={p.img} alt="" loading="lazy" /></span>
                <span className="person__name">{p.name}</span>
                <span className="person__role">{p.role}</span>
              </button>
            ))}
          </div>
          <div className="testimonials__nav">
            <button className="circle-btn" onClick={() => go(-1)} aria-label="Previous review">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" /></svg>
            </button>
            <button className="circle-btn" onClick={() => go(1)} aria-label="Next review">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
