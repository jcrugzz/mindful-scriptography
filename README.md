# Mindful Scriptography

Technology consulting grounded in mindfulness and human-first principles.

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) v4
- Deployed on [Vercel](https://vercel.com)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Deploy preview to Vercel |
| `npm run deploy:prod` | Deploy to production on Vercel |

## Deployment

This project deploys to Vercel via the [Vercel CLI](https://vercel.com/docs/cli).

```bash
# First-time setup: link to your Vercel account
vercel link

# Preview deployment
npm run deploy

# Production deployment
npm run deploy:prod
```

## Project Structure

```
src/
  app/
    layout.tsx    # Root layout (nav, footer, fonts, metadata)
    page.tsx      # Home page
    globals.css   # Tailwind imports and CSS custom properties
```

Add new routes by creating folders under `src/app/` (e.g., `src/app/about/page.tsx`).
