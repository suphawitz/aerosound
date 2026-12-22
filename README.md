# AeroSound — Premium Wireless Headphones Storefront

> Front-end single-product headphone storefront (`AERO-WAVE-25`) modeled on the layout and scroll choreography of [aerosound.framer.website](https://aerosound.framer.website), built with Vite, React 18, Framer Motion, and Lenis.

![Desktop Full-Page Preview](./docs/preview-desktop.png)

## Page Structure (Hero → Footer)

- **Navigation & Utilities (`Nav`, `CartDrawer`, `CookieBanner`):** Top navigation bar (`Story`, `Specs`, `Blog`, `Contact`, `Cart` drawer trigger) with client-side cart state and cookie preferences dialog.
- **Hero (`Hero`):** `highsenses AERO-WAVE-25` display lockup with scroll-scrubbed product rotation, key driver/ANC highlights, and primary `Order Your Pair` CTA.
- **Origin & Stats (`Story`):** Dark editorial brand story (*"The Origin of Pure Listening"*) paired with count-up acoustic metrics (`+32%` driver efficiency, `<0.08%` THD, `38dB` noise reduction).
- **Highlights (`Highlights`):** Scroll-scrubbed product showcase (*"Designed to Reveal More"*) highlighting 40mm carbon drivers, adaptive hybrid ANC, 42-hour battery life, and Bluetooth 5.4.
- **Technical Specifications (`Specs`):** Sticky two-column specification sheet (*"Engineered with Purpose"*) covering acoustics, ANC, connectivity, battery, materials, mics, sensors, and box contents.
- **Colorway Selector (`ColorDesign`):** Scroll-driven colorway switcher (*Petrol Black*, *Deep Turquoise*, *Leather Orange*) synced with store state.
- **Lifestyle Gallery (`Lifestyle`):** Pinned horizontal gallery (*"Made for Motion, Tuned for Comfort"*) showcasing everyday listening scenes.
- **Sound Physics & Showcase (`SoundTech`, `Showcase`):** Bento grid of acoustic engineering cards (*AeroCore™ Drivers*, *Adaptive Sound Engine*, *Hybrid ANC*, *Spatial Listening*, *AeroSound DSP™*) followed by the dark animated frequency waveform showcase (*"Feel every frequency."*).
- **Testimonials (`Testimonials`):** Interactive quote carousel from engineers, producers, and travelers (*"Not Just Heard. Recognized."*).
- **FAQ & Editorial Blog (`Faq`, `Blog`):** Expandable accordion (*"Everything You Need to Know"*) and 3-article journal (*"The Craft of Listening"*).
- **Footer (`Footer`):** Contact details (`hello@aero.sound`), newsletter form (client-side), navigation links, and oversized `aerosound` wordmark.

## Tech Stack

- **Framework:** React 18 + Vite 5 (JavaScript)
- **Animation & Scroll:** Framer Motion (`framer-motion` 11), Lenis smooth scroll (`prefers-reduced-motion` aware)
- **State:** React Context (`src/store.jsx` for selected colorway and shopping cart; no backend)

## Project Structure

- `src/data.js` — Copy, technical specs, FAQ, blog posts, testimonials, colorways, and pricing
- `src/store.jsx` — Selected colorway and cart drawer state
- `src/components/` — Section components plus shared motion primitives in `ui.jsx`
- `public/images/` — Placeholder product and lifestyle photography (Unsplash)

## Quick Start

```bash
npm install
npm run dev      # Start Vite dev server at http://localhost:5173
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build locally
```
