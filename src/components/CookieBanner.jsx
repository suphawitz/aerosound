import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE } from './ui'

const KEY = 'aero-cookie-choice'

export default function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let stored = null
    try { stored = localStorage.getItem(KEY) } catch { /* storage blocked */ }
    if (!stored) {
      const t = setTimeout(() => setShow(true), 2600)
      return () => clearTimeout(t)
    }
  }, [])

  const choose = (v) => {
    try { localStorage.setItem(KEY, v) } catch { /* ignore */ }
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="cookie"
          role="dialog"
          aria-label="Cookie settings"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <h2>Cookie Settings</h2>
          <p>We use cookies to improve your experience, analyze traffic and personalize content. Read our <a href="#contact">Cookie Policy</a>.</p>
          <div className="cookie__btns">
            <button className="btn btn--ghost" onClick={() => choose('rejected')}>Reject all</button>
            <button className="btn btn--ghost" onClick={() => choose('custom')}>Customize</button>
            <button className="btn btn--dark" onClick={() => choose('accepted')}>Accept all</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
