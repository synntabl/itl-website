# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Type-check (tsc -b) then bundle (vite build)
npm run lint      # ESLint on all .ts/.tsx files
npm run preview   # Serve the production build locally
```

No test suite is configured.

## Architecture

Single-page React 19 + TypeScript marketing site for a logistics company, built with Vite. No backend — all data is static/demo.

**Component assembly** (src/App.tsx):
```
App
├── Header        — fixed navbar with logo, nav links, "Quote Now" CTA
├── Hero          — full-screen hero with background image + origin/destination form (useState, no submission)
├── ServicesGrid  — 3-card grid with Framer Motion scroll-triggered fade-ins
├── ProcessSection — 2-col layout: numbered steps + image placeholder, Framer Motion animations
├── FreightManifest — hardcoded demo shipments table
└── footer        — inline in App.tsx
```

## Design System

Defined in [tailwind.config.js](tailwind.config.js):

- **Palette**: `surface` (#121414), `surfaceLow` (#1A1C1C), `surfaceHigh` (#282A2B), `hazardOrange` (#FF4500), `textWhite`, `textGrey` (#C6C6C6)
- **Typography**: Space Grotesk (headlines), Inter (body) — imported via Google Fonts in [src/index.css](src/index.css)
- **Border radius**: Default overridden to `0` (sharp edges everywhere)

## Styling Approach

Hybrid — Tailwind utility classes for most styling; [src/App.css](src/App.css) for complex animation/layout rules (`.hero`, `.counter`, `.ticks`). Responsive via `md:` / `lg:` breakpoints.

## Animations

Framer Motion is used in `ServicesGrid` and `ProcessSection` for `whileInView` scroll-triggered animations and `whileHover` card effects. Pattern: `initial={{ opacity: 0, y: 20 }}` → `whileInView={{ opacity: 1, y: 0 }}`.
