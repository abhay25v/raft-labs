"use client";
import { useState, useEffect } from 'react';
import StartupCard from './StartupCard';
import { StartupQueryParams, Startup } from '../types/startup';
import { filterAndSort } from '../lib/filters';

interface Props {
  all: Startup[];
  initial: Startup[];
  sectors: string[];
}

export default function SearchFilters({ all, initial, sectors }: Props) {
  const [params, setParams] = useState<StartupQueryParams>({ sort: 'funding-desc' });
  const [results, setResults] = useState<Startup[]>(initial);

  useEffect(() => {
    setResults(filterAndSort(all, params));
  }, [all, params]);

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-4">
        <input
          placeholder="Search startups..."
          className="input-base md:col-span-2"
          onChange={e => setParams(p => ({ ...p, search: e.target.value || undefined }))}
        />
        <select
          className="select-base"
          defaultValue=""
          onChange={e => setParams(p => ({ ...p, sector: e.target.value || undefined }))}
        >
          <option value="">All Sectors</option>
          {sectors.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          className="select-base"
          defaultValue="funding-desc"
          onChange={e => setParams(p => ({ ...p, sort: e.target.value as any }))}
        >
          <option value="funding-desc">Funding ↓</option>
          <option value="funding-asc">Funding ↑</option>
          <option value="name-asc">Name A–Z</option>
          <option value="name-desc">Name Z–A</option>
        </select>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {results.map(s => <StartupCard key={s.slug} startup={s} />)}
        {results.length === 0 && <p className="text-muted text-sm">No startups match criteria.</p>}
      </div>
    </div>
  );
}
