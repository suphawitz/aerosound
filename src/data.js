// All copy lives here so sections stay presentational.
// Text is written for this clone (structure mirrors the reference, wording is original).

export const COLORS = [
  { id: 'black', name: 'Petrol Black', hex: '#2b2c2e', tint: 'rgba(0,0,0,0)' },
  { id: 'turquoise', name: 'Deep Turquoise', hex: '#2A6F89', tint: 'rgba(42,111,137,0.55)' },
  { id: 'orange', name: 'Leather Orange', hex: '#D56E2A', tint: 'rgba(213,110,42,0.55)' },
]

export const PRODUCT = {
  name: 'AERO-WAVE-25',
  price: 349,
  image: '/images/hero-product.jpg',
}

export const HERO_SPECS = [
  '40mm Carbon Fiber Drivers',
  'Hybrid Active Noise Cancellation v3.7',
  '42-Hour Battery Life + FastCharge',
  'Low-Latency Bluetooth 5.4',
]

export const STATS = [
  { value: 32, prefix: '+', suffix: '%', decimals: 0, label: 'Improved Driver Efficiency', note: 'Measured against our very first prototype.' },
  { value: 0.08, prefix: '<', suffix: '%', decimals: 2, label: 'Total Harmonic Distortion', note: 'Stays clean even when you turn it all the way up.' },
  { value: 38, prefix: '', suffix: 'dB', decimals: 0, label: 'Noise Reduction', note: 'Hybrid ANC v3.7 with dual-mic processing.' },
]

export const HIGHLIGHTS = [
  { title: 'High-Fidelity Carbon Drivers', text: 'Detailed, full-bodied sound that stays composed at every volume level.' },
  { title: 'Adaptive Hybrid ANC', text: 'Noise control that quietly retunes itself as your surroundings change.' },
  { title: '42-Hour Battery Life', text: 'Built for long stretches — think days of listening, not hours.' },
  { title: 'Low-Latency Bluetooth 5.4', text: 'Tight, lag-free audio for streaming, gaming and video calls.' },
]

export const SPECS = [
  {
    group: 'Acoustic Performance',
    items: [
      ['40mm Carbon Fiber Diaphragms', 'Fast transient response with very low distortion.'],
      ['Frequency Response: 10 Hz – 40 kHz', 'Detail preserved from the deepest bass to the airiest highs.'],
      ['Acoustic Chamber v2.4', 'Reworked airflow paths for smoother, calmer resonance.'],
      ['Sound Pressure Level: 102 dB ± 3 dB', 'Plenty of headroom without losing precision.'],
    ],
  },
  {
    group: 'Noise Cancellation',
    items: [
      ['Hybrid ANC v3.7', 'Feedforward and feedback mics working together.'],
      ['Up to 38 dB Noise Reduction', 'Tuned for flights, trains and open-plan offices.'],
      ['Real-Time Environmental Adjustment', 'Cancellation strength follows your surroundings.'],
      ['Wind-Reduction Mic Mesh', 'Cuts low rumble when you are outdoors.'],
    ],
  },
  {
    group: 'Connectivity',
    items: [
      ['Bluetooth 5.4 Low-Latency', 'Quick pairing and a stable, responsive link.'],
      ['Multipoint Connectivity', 'Hop between phone, laptop and tablet without re-pairing.'],
      ['High-Res Codecs (AAC, LC3)', 'Clean wireless playback with minimal artifacts.'],
      ['Range: Up to 15 meters', 'Holds the signal even in busy RF environments.'],
    ],
  },
  {
    group: 'Battery & Power',
    items: [
      ['Up to 42-Hour Battery Life', 'Measured with ANC switched on.'],
      ['FastCharge 2.0', '10 minutes on the cable gives about 6 hours of play.'],
      ['USB-C Charging', 'One reversible cable for everything.'],
    ],
  },
  {
    group: 'Design & Materials',
    items: [
      ['AeroFrame™ Carbon Composite', 'Light on the head, tough in the bag.'],
      ['Memory Comfort Earcups', 'Dual-density foam that settles to your shape.'],
      ['Matte Soft-Touch Finish', 'Shrugs off fingerprints and light scuffs.'],
    ],
  },
  {
    group: 'Microphones & Calls',
    items: [
      ['4-Mic Beamforming Array', 'Locks onto your voice in noisy places.'],
      ['AI Voice Isolation', 'Strips background chatter from your calls.'],
    ],
  },
  {
    group: 'Sensors & Smart Features',
    items: [
      ['Wear Detection', 'Pauses when you lift them off, resumes when you put them back.'],
      ['Adaptive EQ', 'Rebalances the sound based on fit and seal.'],
      ['Firmware Upgradable', 'New features arrive over the air.'],
    ],
  },
  {
    group: 'In the Box',
    items: [
      ['AeroSound AERO25 Headphones', ''],
      ['USB-C Charging Cable', ''],
      ['Soft Travel Pouch', ''],
      ['Quick Start Guide & Warranty', ''],
    ],
  },
]

export const LIFESTYLE = [
  { img: '/images/lifestyle-1.jpg', caption: 'Made for long, unhurried listening sessions.' },
  { img: '/images/lifestyle-2.jpg', caption: 'Comfortable from the first song to the last.' },
  { img: '/images/lifestyle-3.jpg', caption: 'Sound that keeps up — without interruptions.' },
  { img: '/images/lifestyle-4.jpg', caption: 'Feels natural, hour after hour.' },
  { img: '/images/lifestyle-5.jpg', caption: 'From the studio to the street.' },
]

export const DSP_FEATURES = [
  'Real-Time Signal Optimization',
  'Dynamic Range Control',
  'Phase-Coherent Processing',
  'Content-Aware Tuning',
  'Low-Artifact Enhancement',
]

export const DRIVER_FEATURES = [
  '40mm Carbon Composite Diaphragm',
  'Ultra-low distortion architecture (<0.08% THD)',
  'Wide frequency response (20Hz–40kHz)',
  'Optimized airflow chambers',
]

export const TESTIMONIALS = [
  {
    quote: 'AeroSound manages something rare: technical precision with real emotional warmth. Every note feels deliberate and effortless.',
    name: 'Eleonora Voss',
    role: 'Acoustic Engineer',
    img: '/images/avatar-1.jpg',
  },
  {
    quote: 'I mix for a living and these are the first wireless cans I trust for reference checks. The low end is tight and honest.',
    name: 'Marcus Ellington',
    role: 'DJ & Producer',
    img: '/images/avatar-3.jpg',
  },
  {
    quote: 'Twelve-hour flight, ANC on the whole way, and I still landed with battery to spare. Comfortable the entire time.',
    name: 'Sofia Martínez',
    role: 'Travel Photographer',
    img: '/images/avatar-2.jpg',
  },
  {
    quote: 'The latency is low enough that I game on them daily. Switching to my laptop for calls is instant thanks to multipoint.',
    name: 'Daniel Okafor',
    role: 'Streamer',
    img: '/images/avatar-4.jpg',
  },
]

export const FAQ = [
  ['How does AeroSound get its signature sound?', 'Custom 40mm carbon fiber drivers sit inside a precisely tuned acoustic chamber. Together they give fast transients, low distortion and accurate reproduction across the whole spectrum — clarity and depth without artificial boosting.'],
  ['What makes the noise cancellation “adaptive”?', 'Hybrid ANC v3.7 samples your environment through feedforward and feedback microphones many times a second and adjusts cancellation strength on the fly, so it stays effective on a plane and comfortable in a quiet room.'],
  ['How long does the battery last in daily use?', 'Up to 42 hours with ANC on at moderate volume. Most people charge roughly once a week.'],
  ['How fast is FastCharge?', 'Ten minutes on USB-C gives about six hours of playback — ideal for a quick top-up before you head out.'],
  ['Can I connect to multiple devices at once?', 'Yes. Multipoint keeps two devices connected and switches to whichever starts playing.'],
  ['Which Bluetooth codecs are supported?', 'SBC, AAC and LC3, with LE Audio support ready for compatible devices.'],
  ['Are they good for gaming and streaming?', 'The low-latency signal path keeps audio in sync with video and games, and the beamforming mics handle voice chat well.'],
  ['Are they comfortable for long sessions?', 'Memory-foam earcups, a light carbon composite frame and balanced clamping force are designed for all-day wear.'],
  ['Do they pause automatically when removed?', 'Yes. Wear detection pauses playback when you take them off and resumes when you put them back on.'],
  ['Are software updates supported?', 'Firmware updates arrive over the air through the companion app.'],
]

export const POSTS = [
  {
    title: 'The Pursuit of Pure Sound',
    excerpt: 'Pure sound is not about volume or exaggeration — it is about honesty. Here is how we tune for audio that feels natural, balanced and effortless.',
    img: '/images/blog-1.jpg',
    date: 'Oct 2, 2026',
  },
  {
    title: 'Inside Modern Noise Cancellation',
    excerpt: 'ANC has grown far beyond on and off. Today it is a balance of microphones, algorithms and acoustic design working together quietly.',
    img: '/images/blog-2.jpg',
    date: 'Sep 14, 2026',
  },
  {
    title: 'Designing Headphones for Everyday Comfort',
    excerpt: 'Headphones are worn for hours, in every kind of condition. Real comfort takes more than soft materials — it takes careful engineering.',
    img: '/images/blog-3.jpg',
    date: 'Aug 28, 2026',
  },
]
