import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo, Reveal, EASE } from './ui'

const LEGAL = ['Privacy Policy', 'Cookie Policy', 'Terms & Conditions', 'Delivery & Return', 'Cookie Settings']
const SOCIAL = ['Framer', 'Twitter', 'Instagram', 'LinkedIn']

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | done

  const submit = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus('error')
    setStatus('done') // front-end only: no backend yet
    setEmail('')
  }

  return (
    <footer className="footer" id="contact">
      <div className="container footer__grid">
        <div className="footer__left">
          <Logo />
          <p className="footer__est"><span className="dot" />EST. 2022 — Berlin, Germany</p>
          <a className="footer__big" href="mailto:hello@aero.sound">hello@aero.sound</a>
          <a className="footer__big" href="tel:+49789456123">(+49) 789 456 123</a>

          <form className="newsletter" onSubmit={submit} noValidate>
            <label htmlFor="nl-email" className="newsletter__label">
              Join our mailing list for <strong>product news and stories.</strong>
            </label>
            <div className="newsletter__row">
              <input
                id="nl-email"
                type="email"
                placeholder="jane@example.com"
                autoComplete="email"
                value={email}
                aria-invalid={status === 'error'}
                aria-describedby="nl-help"
                onChange={(e) => { setEmail(e.target.value); if (status !== 'idle') setStatus('idle') }}
              />
              <button className="btn btn--dark" type="submit">Submit</button>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={status}
                id="nl-help"
                className={`newsletter__help ${status}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                {status === 'error' ? 'Please enter a valid email address.' : status === 'done' ? 'Thanks! You are on the list.' : 'No spam. Unsubscribe anytime.'}
              </motion.p>
            </AnimatePresence>
          </form>

          <div className="footer__links">
            <ul>{LEGAL.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
            <ul>{SOCIAL.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
          </div>
        </div>

        <Reveal className="footer__right">
          <img src="/images/product-cable.jpg" alt="" loading="lazy" />
          <p className="footer__fine">
            Prices include VAT where applicable. Battery life, charging times and noise reduction figures are measured under controlled
            conditions and may vary with volume, codec, ANC setting and environment. Product images are illustrative. AeroSound® and
            AERO-WAVE-25 are fictional names used in this demo storefront.
          </p>
        </Reveal>
      </div>
      <div className="container footer__base">
        <span>© {new Date().getFullYear()} AeroSound®</span>
        <span>Demo build · Vite + React</span>
      </div>
      <div className="footer__word" aria-hidden="true">aerosound</div>
    </footer>
  )
}
