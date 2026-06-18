# RemoteRecruit — Home Page

A responsive recreation of the **RemoteRecruit** landing page, built from the
provided Figma design for the Web Developer Technical Examination.

🔗 **Live demo:** _add your deployed URL here_

## Tech stack

- **React 18** (Vite)
- **Tailwind CSS** for styling
- **react-icons** for the icon set
- A small custom `useScrollReveal` hook (IntersectionObserver) for the
  fade/slide-up reveals — no animation library needed

## Features

- Fully responsive layout (mobile, tablet, desktop) with a collapsible mobile nav
- Component-based architecture — reusable `Button`, `Badge`, `Reveal`, `Logo`
  and a shared `FeatureRow` layout
- Smooth scroll-reveal animations on every section
- Hover states / transitions on all interactive elements
- Scroll-to-top button that appears after scrolling
- Lazy-loaded images (`loading="lazy"`) and a single shared font preconnect
- Respects `prefers-reduced-motion`

## Getting started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build
npm run build

# preview the production build locally
npm run preview
```

## Project structure

```
src/
├── App.jsx                 # page composition
├── main.jsx                # entry point
├── index.css               # Tailwind layers + reveal styles
├── hooks/
│   └── useScrollReveal.js  # IntersectionObserver reveal hook
├── data/                   # mock content (faqs, pricing)
└── components/
    ├── layout/             # Navbar, Footer
    ├── ui/                 # Button, Badge, Logo, Reveal, ScrollToTop
    └── sections/           # Hero, GlobalReach, FeeFree, ShowcaseTalents,
                            # CallToAction, CommonQuestions, Pricing
```

## Notes / known limitations

- The illustration panels (job board card, membership card, profile preview,
  dashboard) are **hand-built in JSX/CSS** rather than exported as flat images,
  so they stay crisp and lightweight. Profile photos use local placeholder SVGs
  in `public/avatars/`.
- Copy in the **Common Questions** section is placeholder text, matching the
  Figma design.
- Buttons/links are styled and interactive but not wired to real routes
  (single-page marketing page).

## Deployment

The project is a static Vite build and deploys as-is to Vercel or Netlify:

- **Build command:** `npm run build`
- **Output directory:** `dist`
