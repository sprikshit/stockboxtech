# StockBox Landing Page

A production-ready landing page for **Stockbox Technologies Pvt. Ltd.** built with:

- ⚡ **Vite** – blazing fast dev server & build tool
- ⚛️ **React 18** – component-based UI
- 🔷 **TypeScript** – type-safe code
- 🎨 **Tailwind CSS v3** – utility-first styling with custom StockBox brand tokens

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

Output goes to `dist/` — ready to deploy to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

### 4. Preview production build locally

```bash
npm run preview
```

---

## 📁 Project Structure

```
stockbox-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx        # Sticky nav with mobile hamburger
│   │   ├── Ticker.tsx        # Scrolling market data ticker
│   │   ├── Hero.tsx          # Full-screen hero with live portfolio card
│   │   ├── Products.tsx      # Plans/products grid (3 cards)
│   │   ├── Mentorship.tsx    # Mentors + 6-module curriculum
│   │   ├── WhyUs.tsx         # Benefits / why choose StockBox
│   │   ├── Contact.tsx       # CTA + contact numbers
│   │   └── Footer.tsx        # Full footer with links + disclaimer
│   ├── App.tsx               # Root component – assembles all sections
│   ├── main.tsx              # ReactDOM entry point
│   └── index.css             # Tailwind directives + global styles
├── index.html                # HTML shell (includes Google Fonts)
├── tailwind.config.js        # Custom brand tokens (colors, fonts, animations)
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎨 Brand Tokens (tailwind.config.js)

All StockBox brand colors are defined as Tailwind custom tokens under `sb.*`:

| Token         | Hex       | Usage                        |
|---------------|-----------|------------------------------|
| `sb-dark`     | `#0a1a0f` | Deepest background           |
| `sb-forest`   | `#0d2215` | Section backgrounds          |
| `sb-card`     | `#102b1a` | Card backgrounds             |
| `sb-border`   | `#1a4028` | Subtle borders               |
| `sb-green`    | `#2d6a4f` | Mid-tone green               |
| `sb-lime`     | `#b5e550` | **Primary accent (lime)**    |
| `sb-bright`   | `#d4f04a` | Hover accent                 |
| `sb-yellow`   | `#f0e000` | Secondary highlight          |
| `sb-text`     | `#e8f5e0` | Primary text                 |
| `sb-muted`    | `#7dab8a` | Muted / secondary text       |

### Fonts

| Variable      | Family         | Use         |
|---------------|----------------|-------------|
| `font-display`| Syne           | Headings    |
| `font-body`   | DM Sans        | Body text   |
| `font-mono`   | JetBrains Mono | Data/tickers|

---

## 🔗 Integration Notes

This is a **standalone landing page** ready to be integrated into the main Stockbox website:

- All section `id` attributes match the navbar `href` anchors (`#products`, `#mentorship`, `#why`, `#contact`).
- Components are fully self-contained — no external state management needed.
- Replace placeholder phone numbers / social links in `Contact.tsx` and `Footer.tsx` with live URLs.
- Add real `href` values to footer navigation links once integrated with the main routing system.

---

## 📞 Contact

For more details: **+91 72170 19005** | Mon–Sat, 10am–6pm
