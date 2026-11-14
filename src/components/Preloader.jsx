import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE } from './ui'

export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [gone, setGone] = useState(false)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    let raf
    let timer
    const start = performance.now()
    const dur = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 1600
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur)
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else timer = setTimeout(() => { setGone(true); doneRef.current() }, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); clearTimeout(timer) }
  }, [])

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="preloader"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden="true"
        >
          <div className="preloader__bars">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} style={{ height: [24, 40, 60, 46, 30, 52, 20][i], animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
          <span className="preloader__pct">{String(pct).padStart(3, '0')}</span>
          <span className="preloader__brand">aerosound®</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
