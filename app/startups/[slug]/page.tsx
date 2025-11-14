import { notFound } from 'next/navigation';
import { findBySlug, loadStartups } from '../../../lib/startups';
import { Metadata } from 'next';

interface Props { params: { slug: string } }

export function generateStaticParams() {
  return loadStartups().map(s => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const startup = findBySlug(params.slug);
  if (!startup) return { title: 'Startup Not Found' };
  return {
    title: `${startup.name}`,
    description: startup.description
  };
}

export default function StartupDetail({ params }: Props) {
  const startup = findBySlug(params.slug);
  if (!startup) notFound();
  return (
    <article className="max-w-3xl space-y-8">
      <header className="space-y-2">
        <h1 className="heading-xl">{startup!.name}</h1>
        <p className="text-muted">{startup!.description}</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card-base p-4">
          <h2 className="font-semibold mb-2">Profile</h2>
          <ul className="text-sm space-y-1">
            <li>Sector: {startup!.sector}</li>
            <li>Founded: {startup!.founded}</li>
            <li>HQ: {startup!.hq}</li>
            <li>Funding: ${startup!.funding}M</li>
          </ul>
        </div>
        <div className="card-base p-4">
          <h2 className="font-semibold mb-2">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {startup!.tags.map(t => <span key={t} className="rounded-full bg-border px-3 py-1 text-xs">{t}</span>)}
          </div>
        </div>
      </div>
      <a href={startup!.website} target="_blank" rel="noopener noreferrer" className="btn">Visit Website →</a>
    </article>
  );
}
