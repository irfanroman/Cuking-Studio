# Cuking Studio — Product Requirements Document

**Version:** 1.0  
**Status:** Proposed / awaiting approval  
**Product:** Digital design studio portfolio website

## 1. Overview

Cuking Studio is an independent digital design studio specializing in application design and website design. Build a responsive, typography-driven website that communicates the brand, explains its services, showcases application design projects, establishes credibility through authentic customer reviews, and converts visitors into project inquiries.

The experience should resemble a contemporary editorial publication rather than a generic agency template.

## 2. Goals and audience

- Establish a recognizable studio identity immediately upon arrival.
- Clearly communicate application and website design services.
- Showcase selected application design projects and detailed case studies.
- Build trust through verified customer testimonials.
- Provide a straightforward project inquiry experience.

Target audience: founders, businesses, product teams, and prospective clients seeking digital design services.

Primary conversion: successful project inquiry. Secondary conversions: portfolio exploration and direct contact. Track these only if analytics is approved; no numerical business targets are assumed.

## 3. Scope and information architecture

The homepage must follow this exact sequence:

1. Navigation and hero — brand introduction.
2. Services — application design and website design.
3. Selected work — application design portfolio.
4. Customer reviews.
5. Contact.
6. Footer.

Additional routes: `/work/[slug]` for individual project case studies and a custom 404 page. Authentication, payments, dashboards, a database, and an external CMS are outside the initial scope.

## 4. Visual direction

Use Swiss International Typographic Style combined with contemporary editorial design. The supplied Spaces / Urbanistic Development Institute reference is the primary visual inspiration. Translate its composition into a digital design studio context; do not copy its branding, architectural content, or assets.

### Design principles

- Asymmetric but disciplined grid: 12 columns on desktop, 8 on tablet, 4 on mobile.
- Oversized sans-serif typography, contrasting weights, intentional indentation and strong alignment.
- Generous whitespace, thin horizontal and vertical rules, small numerical labels, and occasional four-point star motifs.
- Varied image proportions, editorial crops, and high-quality application interface mockups.
- Flat surfaces, predominantly square corners, restrained color accents.
- Avoid generic card grids, glassmorphism, heavy shadows, excessive gradients, and decorative animation.

### Proposed design tokens

| Token | Value | Usage |
|---|---|---|
| Canvas | `#F2EFE8` | Primary background |
| Ink | `#141414` | Primary text and rules |
| Accent | `#307768` | Selective emphasis |
| Secondary | `#CFC9C7` | Secondary surfaces |
| Muted | `#858585` | Decorative or nonessential elements; use darker text where contrast requires it |

Typography: Inter as the default freely available typeface; Neue Haas Grotesk or Helvetica Neue only if appropriate licensing and font files are supplied. Use fluid display sizes with `clamp()`, readable body text, and consistent editorial labels. Maintain WCAG AA contrast.

Proposed tagline: **Design with intention. Built for experience.**

## 5. Functional and section requirements

### 00 — Navigation

Display the Cuking Studio wordmark, Home, Services, Work, Reviews, Contact, and a Let's Talk CTA. Use anchor navigation on the homepage and appropriate links from case studies. Provide an accessible mobile menu with keyboard support and visible focus states.

### 01 — Hero / Brand introduction

Make **CUKING STUDIO** the dominant element using oversized, offset typography and contrasting font weights. Include the tagline, a concise description of the studio, an editorial application or website mockup composition, and two actions: Explore Our Work and Start a Project. The brand name and service proposition must be immediately understandable without animation.

### 02 — Services / What we do

Suggested heading: **Thoughtful design for a digital world.**

Present two numbered offerings in an asymmetric editorial layout, not generic icon cards:

- **Application Design:** mobile app UI/UX, dashboards, user flows, wireframes, interactive prototypes, and design systems.
- **Website Design:** corporate websites, landing pages, portfolios, e-commerce interfaces, responsive design, and redesigns.

Each offering includes a concise description, supporting imagery, capabilities, and an inquiry link. Do not imply that software development is sold unless confirmed by the studio.

### 03 — Selected work

Suggested heading: **Design in practice.**

Feature one prominent application design project followed by smaller supporting projects in a varied editorial grid. Each project includes a title, category, year, short description, preview image, and View Project link.

Case study pages include project overview, challenge, approach, interface exploration, and outcomes where verified. Support multiple images, meaningful alternative text, and navigation back to the portfolio. Do not fabricate clients, metrics, or results. Clearly label sample projects as concepts or placeholders.

### 04 — Customer reviews

Suggested heading: **Good design starts with good collaboration.**

Use large quotation typography and thin dividing rules. Support quotation, customer name, role, company, and optional portrait. Use only approved, authentic testimonials in production. During development, show explicitly labeled placeholders; if no verified reviews exist at launch, show a transparent empty state or hide testimonial entries rather than inventing endorsements.

### 05 — Contact

Suggested heading: **Let's make something meaningful.**

Include a project inquiry form with name, email, optional company, service required (Application Design / Website Design / Both), optional estimated budget, and project description. Require name, valid email, service, and description. Provide accessible inline validation, submitting state, success confirmation, and recoverable error feedback. Preserve input on failure and prevent duplicate submissions.

Send inquiries through a secure server-side endpoint using Resend. Validate and limit inputs server-side, add basic abuse protection and rate limiting, and never expose API credentials in the browser. Do not report success unless the email provider accepts the request. Add direct email and social links only when supplied. Provide an appropriate privacy notice before collecting personal information.

### 06 — Footer

Include wordmark, brief studio description, navigation, confirmed contact details, confirmed social links, copyright with current year, and a back-to-top link. Use a structured grid and thin borders.

## 6. Technology stack

| Technology | Responsibility |
|---|---|
| Astro | Main framework, routing, static generation |
| JavaScript (ES6+) | Application language; no authored TypeScript or TSX |
| React / JSX | Interactive islands only where justified |
| Tailwind CSS + custom CSS | Responsive styling, grid and design tokens |
| GSAP + ScrollTrigger | Restrained scroll and reveal animations |
| Lenis | Optional smooth scrolling, only if accessibility and performance are preserved |
| Lucide | Minimal icons |
| Astro Content Collections | Structured portfolio and testimonial content |
| Resend | Server-side inquiry email delivery |
| Vercel | Recommended deployment platform |

Prefer native Astro components and HTML for static sections. Use JavaScript configuration files and avoid authored `.ts` and `.tsx` files; framework-generated type declarations are not application source. If the selected Astro version requires a TypeScript-named content configuration file, use the supported JavaScript configuration where available or document the tooling exception before proceeding. Avoid unnecessary dependencies.

### Deployment architecture

Default: prerender content pages and use an Astro-compatible Vercel server adapter for the on-demand contact endpoint. Keep secrets in server environment variables and provide `.env.example` with placeholders only.

Alternative: deploy static `dist/` output to cPanel. On shared hosting without a supported Node runtime, use a separately hosted secure contact endpoint or PHP handler. Static hosting alone cannot execute the Astro server endpoint. Confirm the deployment target before implementation.

## 7. Proposed project structure

```text
cuking-studio/
├── public/
│   ├── images/
│   └── fonts/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── content/
│   │   ├── projects/
│   │   └── testimonials/
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── work/[slug].astro
│   │   └── api/contact.js
│   ├── scripts/
│   ├── styles/
│   └── lib/
├── astro.config.mjs
├── .env.example
├── package.json
└── README.md
```

Adapt the content collection configuration to the installed Astro version. Keep content, presentation, and server logic separate.

## 8. Motion and interaction

Use restrained staggered typography reveals, image reveals, subtle parallax, animated divider lines, and portfolio hover transitions. All content must remain available without animation. Respect `prefers-reduced-motion`, preserve native keyboard navigation, avoid scroll hijacking, and ensure touch devices do not depend on hover. Disable smooth scrolling if it interferes with accessibility or navigation.

## 9. Non-functional requirements

- Responsive layouts from 320px mobile through large desktop; no unintended horizontal overflow.
- Semantic HTML, keyboard accessibility, visible focus, accessible forms, meaningful alt text, and WCAG 2.2 AA as the target.
- Optimized responsive images, lazy loading below the fold, optimized fonts, and minimal hydration.
- SEO: unique titles and descriptions, canonical URLs, Open Graph metadata, sitemap, robots.txt, and truthful structured data where appropriate.
- Performance targets: Lighthouse mobile performance and accessibility scores of 90+ under representative test conditions; Core Web Vitals targets of LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile when field data becomes available.
- No exposed secrets, fabricated endorsements, broken navigation, or avoidable console errors.

## 10. Acceptance criteria

- [ ] Homepage contains all six required sections in the specified order.
- [ ] Brand name and both services are clear above or near the fold.
- [ ] Visual implementation follows the supplied Swiss editorial reference without copying its identity.
- [ ] Portfolio entries are data-driven and link to working case study routes.
- [ ] Reviews are verified or transparently identified as placeholders during development.
- [ ] Contact form passes validation, success, failure, and duplicate-submission tests.
- [ ] Navigation and forms work with keyboard and touch input.
- [ ] Reduced-motion mode works and content is readable without animation.
- [ ] Layout is tested at 320, 375, 768, 1024, and 1440px widths.
- [ ] Production build succeeds; SEO metadata and deployment instructions are present.
- [ ] Performance and accessibility are tested and any unmet targets documented.

## 11. Implementation plan (not yet authorized)

1. Confirm brand assets, copy, portfolio, testimonials, and hosting target.
2. Establish design tokens, grid, typography, and responsive layout.
3. Build static homepage and reusable sections.
4. Add content collections and case study routes.
5. Implement contact processing and restrained motion.
6. Test accessibility, responsiveness, SEO, performance, and deployment readiness.

## 12. Open decisions and dependencies

The palette, tagline, section headings, case study routes, form fields, motion direction, and Vercel deployment are proposed defaults rather than confirmed brand requirements. Actual logo, project assets, approved testimonials, contact email, social URLs, domain, privacy information, and Resend credentials are not yet provided. No real customer or business information should be invented.

## 13. Instructions for the implementation agent

Treat this PRD and the supplied visual reference as the source of truth. Build a production-ready website only after the owner explicitly authorizes implementation. Before coding, summarize the proposed architecture, identify unresolved dependencies, and confirm any material deviations. Use clearly marked development placeholders when approved. Deliver source code, setup instructions, environment variable documentation, and test results. Do not deploy publicly without authorization.

**Current instruction: planning only. Do not initialize a repository, install dependencies, generate website code, or deploy until explicitly requested.**
