import fs from 'fs';
import path from 'path';
import { Startup, StartupQueryParams } from '../types/startup';

const dataPath = path.join(process.cwd(), 'data', 'startups.json');

export function loadStartups(): Startup[] {
  const raw = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw) as Startup[];
}

export function getAllSectors(): string[] {
  const startups = loadStartups();
  return Array.from(new Set(startups.map(s => s.sector))).sort();
}

export function findBySlug(slug: string): Startup | undefined {
  return loadStartups().find(s => s.slug === slug);
}

export function filterSortStartups(params: StartupQueryParams): Startup[] {
  let items = loadStartups();
  const { search, sector, sort } = params;
  if (search) {
    const q = search.toLowerCase();
    items = items.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.tags.some(t => t.toLowerCase().includes(q))
    );
  }
  if (sector) {
    items = items.filter(s => s.sector === sector);
  }
  if (sort) {
    switch (sort) {
      case 'funding-desc':
        items = [...items].sort((a, b) => b.funding - a.funding);
        break;
      case 'funding-asc':
        items = [...items].sort((a, b) => a.funding - b.funding);
        break;
      case 'name-asc':
        items = [...items].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        items = [...items].sort((a, b) => b.name.localeCompare(a.name));
        break;
    }
  }
  return items;
}

export function getTopFunded(limit = 10): Startup[] {
  return loadStartups()
    .slice()
    .sort((a, b) => b.funding - a.funding)
    .slice(0, limit);
}

export function generateSlug(name: string): string {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
