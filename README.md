# Portfolio - Sergio Alejandro Romero Rivera

Minimalist developer portfolio built with Astro and Tailwind CSS.

## Setup

```bash
pnpm install
pnpm dev          # Start dev server at localhost:4321
```

## Build & Deploy

```bash
pnpm build        # Build to ./dist/
pnpm preview      # Preview build locally
```

For Vercel deployment, connect your repository and it will auto-detect Astro settings.

## Customization

Edit content in `src/data/portfolio.ts`:
- Personal info and social links
- About section
- Projects (featured and other)
- Work experience
- Tech stack

Update domain in `astro.config.mjs` for canonical URLs.

## Project Structure

```
src/
├── pages/index.astro      # Main page
├── layouts/Layout.astro   # Base HTML layout
├── components/            # Hero, About, Projects, Experience, etc.
├── data/portfolio.ts      # All content data
└── styles/global.css      # Tailwind config
```

## Tech Stack

- [Astro](https://astro.build) - Static site generator
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Lucide](https://lucide.dev) - Icons
