# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server (localhost:3000)
npm run build        # Production build
npm run lint         # Run ESLint
npm run deploy       # Deploy preview to Vercel
npm run deploy:prod  # Deploy to production on Vercel
```

## Architecture

This is a Next.js 16 (App Router) site using React 19, TypeScript, and Tailwind CSS v4.

### Key Files

- `src/app/layout.tsx` - Root layout with fixed header/footer, Inter font, and Vercel Speed Insights
- `src/app/globals.css` - Tailwind v4 configuration using `@theme inline` for CSS custom properties
- `src/app/page.tsx` - Home page

### Path Alias

Use `@/*` to import from `src/*` (configured in tsconfig.json).

### Styling

- Tailwind CSS v4 with PostCSS
- CSS custom properties for theming: `--background`, `--foreground`
- Dark mode via `prefers-color-scheme` media query
- Inter font loaded via `next/font/google`

### Adding Routes

Create new routes as folders under `src/app/` (e.g., `src/app/about/page.tsx`).
