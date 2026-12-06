# Cuking Studio — Digital Design Studio Website

Typography-driven Swiss International Typographic Style portfolio website for **Cuking Studio**, an independent UI/UX design practice specializing in **Application Design**, **Website Design**, **Interactive Prototyping**, and **Design-System Handoff**.

## Technology Stack

- **Astro 5** (`output: 'static'`) — Prerendered static HTML, routing, SEO/sitemap, and Content Collections (`src/content.config.mjs`)
- **JavaScript (ES6+)** — Pure `.mjs`, `.js`, and `.jsx` source files (zero authored TypeScript `.ts`/`.tsx`)
- **React 19** — Selective interactive islands (`MobileNavDrawer.jsx` on `<1024px` viewports and `ContactForm.jsx` when scrolled into view)
- **Tailwind CSS v4 + Custom Swiss CSS** — 12/8/4 asymmetric grid, hairline rules, fluid `clamp()` display typography, and WCAG 2.2 AA tokens
- **GSAP + ScrollTrigger** — Restrained editorial reveals gated behind `(prefers-reduced-motion: no-preference)`
- **Web3Forms** — Static-compatible inquiry form delivery to `contact@pann.my.id` with honeypot, rate cooldown, and input preservation on failure

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and populate your Web3Forms key:
   ```env
   PUBLIC_SITE_URL=https://pann.my.id
   PUBLIC_WEB3FORMS_ACCESS_KEY=your_actual_web3forms_access_key
   PUBLIC_SHOW_PLACEHOLDER_REVIEWS=true
   ```
   - Create a free access key at [https://web3forms.com](https://web3forms.com) bound to `contact@pann.my.id`.
   - Set `PUBLIC_SHOW_PLACEHOLDER_REVIEWS=false` before going live if verified customer testimonials have not yet been added to `src/content/testimonials/reviews.json`.

3. **Start local development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   npm run preview
   ```

## Content Management

- **Portfolio Case Studies:** Markdown entries in `src/content/projects/*.md` validated by `src/content.config.mjs`. Sample concept studies carry `isSample: true` to display transparent `Concept / Sample Project` badges.
- **Customer Reviews:** JSON entries in `src/content/testimonials/reviews.json`. Set `"verified": true` on approved client quotes.
- **Studio Configuration:** Update `src/lib/site-config.js` to add live Dribbble / Instagram profile URLs when ready (currently rendered as clean Swiss icon cells without broken links).

## Deployment

Because inquiry delivery uses **Web3Forms**, the entire build compiles to static `dist/` assets:
- **Vercel / Netlify / Cloudflare Pages:** Connect the repository, set `Build Command` to `npm run build`, `Output Directory` to `dist`, and configure the environment variables from `.env.example`.
- **cPanel / Shared Static Hosting:** Run `npm run build` locally (with `.env` configured) and upload the contents of `dist/` to `public_html/`.
