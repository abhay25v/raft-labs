# Startup Directory

A polished, statically generated Next.js 14 + TypeScript + Tailwind CSS project showcasing a curated (synthetic) startup dataset with search, filtering, sorting, dark mode, and funding rankings.

## Tech Stack
- Next.js 14 App Router
- TypeScript (strict) + path aliases
- Tailwind CSS (custom design tokens + dark mode class strategy)
- next-themes for dark mode toggling
- Static JSON data (no database)
- Jest + Testing Library for unit tests
- ESLint + Prettier for code quality/format
- Automatic sitemap & robots route via App Router

### Design Inspiration
- Clean directory feel inspired by Product Hunt, YC startup lists, and GitHub's minimal repo cards.
- Emphasis on readable spacing, subtle elevation (custom shadow scale), and token-driven theming.
- Dark mode designed first: neutral surfaces with accent color derived from CSS variables for easy future palette swaps.
- Card layout optimized for scanning: name > key metrics > short description.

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

## Dataset
File: `data/startups.json` (100 entries). Each record structure:
```
{
	name: string,
	slug: string,
	logo: string (path placeholder),
	sector: string,
	funding: number (USD millions, fictional),
	hq: string (City, Country),
	website: string (placeholder URL),
	description: string (concise marketing blurb),
	tags: string[],
	founded: number (year)
}
```
Sectors represented (sample): AI, FinTech, HealthTech, ClimateTech, Robotics, Cybersecurity, BioTech, AgriTech, DeepTech, E-commerce, EdTech, DevTools, SaaS, DataInfra, IoT.

### Source URL
No external scraping source. Dataset is fully synthetic and handcrafted for assessment purposes. (If needed, treat the repository path `data/startups.json` as the authoritative source.)

### Editing
Update `data/startups.json` then run `npm run build` to regenerate static pages. Preserve existing `slug` values for continuity of static paths.

## Generation Methodology
The dataset was programmatically curated (not scraped):
- Defined a sectors array and ensured broad coverage (innovation + traditional domains).
- Assigned funding using tiered pseudo-ranges per sector (e.g. AI/FinTech higher median than AgriTech) to enable meaningful rankings.
- Generated slugs by lowercasing name, replacing spaces and punctuation with hyphens, ensuring uniqueness.
- Added tags by combining sector, thematic keywords ("platform", "analytics", "automation", etc.), and a couple of differentiators for search usefulness.
- Ensured description length stays within ~140–160 chars for card readability without truncation logic.
- Distributed years founded across a realistic spread (2012–2025) to allow potential timeline features.
- Manually spot-checked for duplicates and semantic variety (avoid repeating identical tag sets).

All funding numbers and company details are fictional; no real-world inference should be made.

## Adding Fonts
Place font files in `public/fonts` and adjust the configuration in `app/layout.tsx`.

## Deployment
Deploy on Vercel. The sitemap (`/sitemap.xml`) and `robots.txt` auto-generate from static data.

## AI Prompt Examples
Below are sample AI prompts used during development (trimmed for brevity):
```text
Prompt 1 (Initial Scaffold): "Create a production-quality Next.js 14 + TypeScript + Tailwind project with a static JSON startup directory featuring search, filter, sort, dark mode, sitemap, robots, and one Jest test."

Prompt 2 (CSS Fix): "Globals.css has escaped \n characters breaking build. Rewrite with proper Tailwind layers, color tokens, and a select element style for dark mode readability."

Prompt 3 (Dataset Scaling): "Expand startups.json to at least 100 diverse synthetic startups across multiple tech sectors with funding numbers, unique slugs, and varied tags."
```

## Future Improvements (With 2 More Days)
- Pagination + optional infinite scroll (improve initial load & UX).
- Fuse.js or Lunr-based fuzzy search for better relevance ranking.
- Accessibility pass: keyboard trap tests, focus rings, ARIA for filters.
- Add dynamic Open Graph image generation per startup page.
- Integrate shadcn/ui for richer components (Dialog, Select, Skeleton).
- ISR or on-demand revalidation to allow dataset updates without full rebuild.
- Funding trend mini-charts (Sparkline) per card using lightweight SVG.
- Test coverage expansion: filtering logic edge cases, sitemap integrity, dark mode snapshot.
- Performance profiling & list virtualization for very large datasets.
- Analytics (e.g., PostHog) to observe search/filter usage patterns.
- Optional real dataset ingestion pipeline (CSV/Google Sheet -> transform -> static JSON).

---
Built as an assessment scaffold. Clean, minimal, production-oriented.
