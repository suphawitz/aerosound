import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { StoreProvider } from './store'
import Preloader from './components/Preloader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Story from './components/Story'
import Highlights from './components/Highlights'
import Specs from './components/Specs'
import ColorDesign from './components/ColorDesign'
import Lifestyle from './components/Lifestyle'
import SoundTech from './components/SoundTech'
import Showcase from './components/Showcase'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Blog from './components/Blog'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import CookieBanner from './components/CookieBanner'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  // Smooth scrolling (skipped when the user prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    window.__lenis = lenis
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !loaded)
  }, [loaded])

  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <Preloader onDone={() => setLoaded(true)} />
        <Nav />
        <main>
          <Hero ready={loaded} />
          <Story />
          <Highlights />
          <Specs />
          <ColorDesign />
          <Lifestyle />
          <SoundTech />
          <Showcase />
          <Testimonials />
          <Faq />
          <Blog />
        </main>
        <Footer />
        <CartDrawer />
        <CookieBanner />
      </StoreProvider>
    </MotionConfig>
  )
}
