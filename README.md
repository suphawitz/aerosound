# Aerosound clone (front-end only)

Single-product headphone storefront modelled on the layout and motion of aerosound.framer.website.
Vite + React 18 + Framer Motion + Lenis. No backend yet — cart, checkout and newsletter are client-side only.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

- `src/data.js` – all copy, specs, FAQ, blog posts, colorways and price
- `src/store.jsx` – selected color + cart state (React context)
- `src/components/` – one file per section; shared motion helpers in `ui.jsx`
- `public/images/` – sample photos from Unsplash (placeholders; swap for real product renders)

Motion: preloader, masked headline reveals, scroll-scrubbed product rotation (Hero, Highlights, Showcase),
word-by-word scroll text, count-up stats, pinned horizontal lifestyle gallery, scroll-driven colorway switch,
animated waveforms, testimonial carousel, accordion FAQ, clip-path image reveals, cart drawer.
`prefers-reduced-motion` disables smooth scroll and loops.
