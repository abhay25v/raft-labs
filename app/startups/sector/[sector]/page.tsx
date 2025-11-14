import { loadStartups, getAllSectors } from '../../../../lib/startups';
import StartupCard from '../../../../components/StartupCard';
import { Metadata } from 'next';

interface Props { params: { sector: string } }

export function generateStaticParams() {
  return getAllSectors().map(sector => ({ sector }));
}

export function generateMetadata({ params }: Props): Metadata {
  return {
    title: `${params.sector} Startups`,
    description: `Browse startups in the ${params.sector} sector.`
  };
}

export default function SectorPage({ params }: Props) {
  const items = loadStartups().filter(s => s.sector === params.sector);
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="heading-xl">{params.sector}</h1>
        <p className="text-muted">Found {items.length} startups in this sector.</p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map(s => <StartupCard key={s.slug} startup={s} />)}
      </div>
    </div>
  );
}
