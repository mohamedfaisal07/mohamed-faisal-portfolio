<div align="center">
  <img src="./docs/logo.svg" alt="Mohamed Faisal S — Full-Stack Developer & Applied AI Logo" width="420" />

  <h3>Engineering resilient systems &amp; kinetic interfaces from API to edge.</h3>

  <p>
    An editorial, pure-frontend developer portfolio built with <strong>React</strong>, <strong>TypeScript</strong>, <strong>Tailwind CSS</strong>, <strong>GSAP</strong>, <strong>ScrollTrigger</strong>, and <strong>Lenis</strong>—featuring a primary <strong>Editorial Obsidian</strong> dark mode, a <strong>Warm Paper</strong> light mode toggle, pinned horizontal storytelling, and full reduced-motion support.
  </p>

  <p>
    <a href="https://mohamed-faisal-portfolio.vercel.app"><strong>Live Portfolio</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/mohamedfaisal07"><strong>GitHub</strong></a>
    &nbsp;·&nbsp;
    <a href="https://www.linkedin.com/in/mohamed-faisal-s-007url/"><strong>LinkedIn</strong></a>
    &nbsp;·&nbsp;
    <a href="mailto:faisal.sathiq@gmail.com"><strong>Email</strong></a>
  </p>
</div>

---

## Preview

### Editorial Obsidian (Primary Dark Mode)
<p align="center">
  <img src="./docs/hero-dark.jpg" alt="Mohamed Faisal S Portfolio — Editorial Obsidian Dark Mode Hero" width="100%" />
</p>

### Warm Paper (Light Mode Toggle)
<p align="center">
  <img src="./docs/hero-light.jpg" alt="Mohamed Faisal S Portfolio — Warm Paper Light Mode Hero" width="100%" />
</p>

---

## Motion & Visual Storytelling Architecture

Every scroll interaction is built on a centralized motion design system (`src/motion/tokens.ts`) with custom `CustomEase` curves (`editorialOut`, `curtainClip`, `tactile`) and frame-locked `Lenis` + `gsap.ticker` synchronization:

1. **01 · Overview — Scroll-Triggered Portrait Emergence**
   - Opens with masked split-line typography (`MOHAMED FAISAL S.`) beside a pure-canvas aperture (`SCROLL TO ILLUMINATE`) that expands via a pinned `ScrollTrigger` circular iris (`circle(0% -> 85%)`), expanding light-ring, and telemetry plate reveal in both Dark and Light modes.
2. **02 · Thesis — Scroll-Scrubbed Typography & Kinetic Ribbons**
   - Word-by-word scrubbed opacity sweep paired with opposing scroll-coupled horizontal tracks and an operational metrics ledger (`3+ YRS` CEO leadership, `+15%` Y1 revenue lift, `FULL-STACK` delivery).
3. **03 · Architecture — Pinned 4-Layer System Topology**
   - Desktop pinned stage cycling through **Frontend**, **Backend & APIs**, **Data & Security**, and **Cloud & QA** with a scroll-scrubbed vertical SVG data-bus spine and clickable layer jumps.
4. **04 · Selected Work — Pinned Horizontal Scroll Gallery**
   - Seamless `clip-path` portal entry expanding into a desktop pinned horizontal rail (`containerAnimation` vertical parallax + inner screenshot horizontal pan) showcasing live previews of [**Niyaz Opticals**](https://www.niyazopticals.me/) and [**borrow.io**](https://borrow-io.vercel.app/), plus a slide-over architecture specs drawer.
5. **05 · Capabilities — Filterable Technical Matrix**
   - Interactive domain filters (`All`, `Frontend`, `Backend & APIs`, `Data & Auth`, `Cloud & Testing`) covering the full production stack.
6. **06 · Trajectory & 07 · Contact Desk**
   - Scrubbed vertical timeline spine covering **Niyaz Opticals (CEO, 2022–2025)** and **B.Tech (Hons) CSE — Applied AI @ LPU × Kalvium (2025–2029)**, closing with one-click email copy and a client-side brief composer.

---

## Featured Projects

| Project | Summary | Live | Source |
| :--- | :--- | :--- | :--- |
| **Niyaz Opticals** | Commercial eyewear storefront, prescription lens configurator, online checkout, order tracking, and store admin portal. | [niyazopticals.me](https://www.niyazopticals.me/) | [Repository](https://github.com/mohamedfaisal07/NiyazOpticals.com) |
| **borrow.io** | Personal lending & borrowing ledger tracking items and shared expenses with private check-in reminders separate from agreed return dates. | [borrow-io.vercel.app](https://borrow-io.vercel.app/) | [Repository](https://github.com/mohamedfaisal07/borrow.io) |
| **StayStronge** | Personalized fitness & nutrition platform with daily macro tracking, weekly meal plans, set-by-set training volume, and AI Coach. | [staystronge-delta.vercel.app](https://staystronge-delta.vercel.app/) | — |

---

## Tech Stack

- **Core Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Motion Engine:** GSAP, ScrollTrigger, CustomEase, Lenis Smooth Scroll
- **Accessibility & Performance:** `gsap.matchMedia()` desktop/mobile separation, `prefers-reduced-motion: reduce` support, modal scroll-lock, GPU-composited transforms (`force3D`), and `overflow-x: clip` layout stability.

---

## Local Development

```bash
git clone https://github.com/mohamedfaisal07/mohamed-faisal-portfolio.git
cd mohamed-faisal-portfolio
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

<div align="center">
  <sub>Designed &amp; engineered by <strong>Mohamed Faisal S</strong> · Tiruchirappalli, Tamil Nadu, India</sub>
</div>
