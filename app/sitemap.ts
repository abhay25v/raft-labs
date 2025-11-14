import { MetadataRoute } from 'next';
import { loadStartups, getAllSectors } from '../lib/startups';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com';
  const startups = loadStartups();
  const sectors = getAllSectors();
  const entries: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: base + '/startups', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: base + '/rankings/top-funded', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 }
  ];
  startups.forEach(s => entries.push({ url: `${base}/startups/${s.slug}`, lastModified: new Date(s.founded,0,1), changeFrequency: 'monthly', priority: 0.7 }));
  sectors.forEach(sec => entries.push({ url: `${base}/startups/sector/${sec}`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 }));
  return entries;
}
