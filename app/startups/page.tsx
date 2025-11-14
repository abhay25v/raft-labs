import { loadStartups, getAllSectors } from '../../lib/startups';
import SearchFilters from '../../components/SearchFilters';
import { filterAndSort } from '../../lib/filters';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Startups',
  description: 'Browse the full curated list of startups.'
};

export default function StartupsPage() {
  const all = loadStartups();
  const sectors = getAllSectors();
  const initial = filterAndSort(all, { sort: 'funding-desc' });
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="heading-xl">Startups</h1>
        <p className="text-muted max-w-prose">Search, filter by sector, and sort by funding or name. Data is static and ideal for demonstrating SSG + interactive filtering.</p>
      </div>
      <SearchFilters all={all} initial={initial} sectors={sectors} />
      <p className="text-xs text-muted">Total: {all.length}</p>
    </div>
  );
}
