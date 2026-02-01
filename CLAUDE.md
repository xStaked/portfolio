# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Minimalist developer portfolio built with Astro 5.x and Tailwind CSS 4.x. Designed for ultra-fast performance with near-zero JavaScript.

## Commands

```bash
pnpm dev      # Start dev server at localhost:4321
pnpm build    # Build production site to ./dist/
pnpm preview  # Preview production build locally
pnpm astro    # Run Astro CLI (e.g., astro add, astro check)
```

## Architecture

```
src/
├── pages/index.astro      # Single-page portfolio (file-based routing)
├── layouts/Layout.astro   # Base HTML with SEO meta tags
├── components/            # Section components (Hero, About, Projects, etc.)
├── data/portfolio.ts      # Centralized content data - edit this to update content
└── styles/global.css      # Tailwind config and custom animations
```

## Content Updates

All portfolio content lives in `src/data/portfolio.ts`:
- `personal` - Name, headline, social links
- `about` - Bio paragraphs, current focus items
- `featuredProjects` / `otherProjects` - Project details with tech stacks
- `experiences` - Work history timeline
- `techStack` - Categorized skills

## Styling

Uses Tailwind CSS 4.x with custom theme variables in `global.css`:
- `--color-background`, `--color-text-primary`, `--color-accent`, etc.
- Custom `animate-fade-in` utility with delay variants

## Deployment

Configured for Vercel static deployment. Update `site` in `astro.config.mjs` with production domain.
