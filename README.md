# 92 Power Solutions — Production Website

> Reliable Power. Brighten Your Future.

A premium, production-ready Next.js 14 website for **92 Power Solutions** — a solar, electrical, and security company based in Abuja, Nigeria.

---

## 🚀 Quick Start

### Prerequisites
- Node.js **18+** (recommended: Node 20)
- npm or yarn

### 1. Install dependencies

```bash
npm install
# or
yarn install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Build for Production

```bash
npm run build
```

This generates a fully static export in the `/out` folder — ready for any static hosting platform.

---

## ☁️ Deploy

### Option A — Vercel (Recommended, One Click)

1. Push this folder to a GitHub/GitLab repo
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your repo
4. Vercel auto-detects Next.js — click **Deploy**

Done. Live in ~1 minute.

### Option B — Netlify

1. Push to GitHub/GitLab
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Build command: `npm run build`
4. Publish directory: `out`
5. Click **Deploy site**

### Option C — cPanel / Traditional Hosting

1. Run `npm run build` locally
2. Upload the contents of the `/out` folder to your `public_html` directory via FTP/cPanel File Manager

---

## 📁 Project Structure

```
92-power-solutions/
├── app/
│   ├── globals.css        # Design tokens, base styles, animations
│   ├── layout.tsx         # Root layout + SEO metadata
│   └── page.tsx           # Main page (assembles all sections)
│
├── components/
│   ├── Navbar.tsx         # Fixed navbar with scroll effect + mobile menu
│   ├── Footer.tsx         # Luxury footer with links and contact
│   ├── sections/
│   │   ├── Hero.tsx           # Hero with particles, orbs, stats card
│   │   ├── Ticker.tsx         # Scrolling marquee band
│   │   ├── About.tsx          # Company overview section
│   │   ├── Services.tsx       # 8 service cards grid
│   │   ├── SolarShowcase.tsx  # Solar & inverter highlight section
│   │   ├── StatsBand.tsx      # Blue stats highlight band
│   │   ├── SecuritySection.tsx # CCTV, fence, fire alarm cards
│   │   ├── WhyChooseUs.tsx    # 6 reasons grid
│   │   └── Contact.tsx        # Contact form + info cards
│   └── ui/
│       └── useScrollReveal.ts # Intersection observer reveal hook
│
├── public/                # Static assets (add favicon.ico, og-image.png here)
├── next.config.js         # Static export config
├── tailwind.config.ts     # Tailwind design tokens
├── tsconfig.json
├── vercel.json            # Vercel deploy config
├── netlify.toml           # Netlify deploy config
└── package.json
```

---

## 🎨 Brand Colors

| Token  | Hex       | Use                        |
|--------|-----------|----------------------------|
| Navy   | `#0a1628` | Primary background         |
| Navy2  | `#0d1f3c` | Section backgrounds        |
| Elec   | `#00aaff` | Accent, CTAs, highlights   |
| Gold   | `#f5c518` | Logo ring, warm accents    |
| White  | `#f0f4ff` | Body text                  |
| Grey   | `#8fa0bb` | Secondary/muted text       |

---

## ✨ Features

- **Fully static export** — deploy anywhere, no server needed
- **SEO optimised** — proper metadata, Open Graph, structured headings
- **Responsive** — mobile-first, tested at all breakpoints
- **Framer Motion** — cinematic entrance animations, staggered reveals
- **Intersection Observer** — scroll-triggered section reveals
- **Particle system** — animated hero background particles
- **Glass morphism** — backdrop-blur cards throughout
- **Ticker/marquee** — animated services band
- **Contact form** — with service selector and success state
- **Vercel + Netlify** deploy configs included

---

## 📞 Business Contact

- **Address:** 9 Ajato Gandonu Close, Lifecamp, Abuja
- **Phone:** 08159667488 | +234 704 109 2345 | +234 808 225 2327
- **Email:** solutionby92power@gmail.com
- **Social:** @92powersolutions (Instagram, TikTok, Facebook)
