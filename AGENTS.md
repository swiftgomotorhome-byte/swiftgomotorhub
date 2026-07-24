# SwiftGo Motorhub Website

## Project Overview

This repository contains the SwiftGo Motorhub corporate marketing website. It presents the company's car sales, financing, trade-in, car hire, and 1% commission selling services, with WhatsApp as the primary conversion channel.

## Technology

- TanStack Start with React 19 and file-based routing
- TypeScript in strict mode
- Tailwind CSS 4 plus custom global CSS
- Lucide React icons
- Netlify deployment through the TanStack Start adapter

## Key Directories

- `src/routes/` contains application routes. `index.tsx` is the single-page marketing experience and `__root.tsx` owns metadata and the document shell.
- `src/styles.css` contains the complete visual system, responsive layouts, animation, and interaction states.
- `public/assets/` contains project-owned brand assets, including the supplied SwiftGo logo.
- `.netlify/` contains platform-generated context and the completion summary.

## Conventions

- Use PascalCase for React components and camelCase for local values.
- Keep page sections semantic and preserve accessible labels for icon-only controls.
- Maintain the black, warm-white, and SwiftGo red palette through CSS variables.
- Use `Barlow Condensed` for display typography and `Manrope` for body content.
- Keep customer-facing calls to action linked directly to the official phone, WhatsApp, email, or social account.
- Prefer CSS transitions on `transform` and `opacity` for motion.

## Architecture Notes

- The site intentionally uses a single route with anchored sections to keep navigation fast and focused.
- Vehicle imagery is loaded from optimized Unsplash URLs while the uploaded logo is stored locally.
- The contact experience does not collect or persist data; it routes enquiries directly to SwiftGo's existing channels.
- The floating WhatsApp action remains available across all viewport sizes.

## Local Development

Install dependencies with `pnpm install`, then run `pnpm dev`. Production builds use `pnpm build` through Netlify.
