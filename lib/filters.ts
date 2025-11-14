import { Startup, StartupQueryParams } from '../types/startup';

export function filterAndSort(source: Startup[], params: StartupQueryParams): Startup[] {
  const { search, sector, sort } = params;
  let items = [...source];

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

  switch (sort) {
    case 'funding-asc':
      items.sort((a, b) => a.funding - b.funding);
      break;
    case 'name-asc':
      items.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      items.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'funding-desc':
    default:
      items.sort((a, b) => b.funding - a.funding);
      break;
  }

  return items;
}

export function sectorsFrom(source: Startup[]): string[] {
  return Array.from(new Set(source.map(s => s.sector))).sort();
}
