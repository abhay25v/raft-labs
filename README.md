# Startup Directory

A polished, statically generated Next.js 14 + TypeScript + Tailwind CSS project showcasing a curated startup dataset with search, filtering, sorting, dark mode, and funding rankings.

## Tech Stack
- Next.js 14 App Router
- TypeScript
- Tailwind CSS (custom design tokens)
- next-themes for dark mode
- Static JSON data (no database)
- Jest + Testing Library for unit tests

## Features
- Landing page with preview grid
- Directory listing with client-side interactive search, sector filter, and sorting
- Dynamic startup detail pages (SSG)
- Sector listing pages (SSG)
- Top funded rankings page
- SEO: metadata, sitemap, robots.txt
- Responsive, accessible UI with modern hover/toggle animations
- Local font integration placeholder

## Getting Started

```powershell
# Install dependencies
npm install

# Run dev server
npm run dev

# Lint
npm run lint

# Run tests
npm test

# Build production
npm run build
npm start
```

## Data
Edit `data/startups.json` and re-run `npm run build` for updated static pages. Slugs should remain stable; ensure each startup has a unique `slug`.

## Adding Fonts
Place font files in `public/fonts` and adjust the configuration in `app/layout.tsx`.

## Deployment
Deploy on Vercel. The sitemap (`/sitemap.xml`) and `robots.txt` auto-generate from static data.

## Next Improvements
- Add shadcn/ui components (e.g., Dialog for advanced filters)
- Funding history charts via lightweight client component
- Pagination for large datasets

---
Built as an assessment scaffold. Clean, minimal, production-oriented.
