import { getTopFunded } from '../../../lib/startups';
import { Metadata } from 'next';
import StartupCard from '../../../components/StartupCard';

export const metadata: Metadata = {
  title: 'Top Funded Startups',
  description: 'Highest funded startups in the directory.'
};

export default function TopFundedPage() {
  const items = getTopFunded(20);
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="heading-xl">Top Funded</h1>
        <p className="text-muted">Ranking startups by disclosed total funding (sample data).</p>
      </header>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((s, i) => (
          <li key={s.slug} className="relative">
            <div className="absolute -top-2 -left-2 h-8 w-8 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center text-xs font-semibold shadow-soft">{i + 1}</div>
            <StartupCard startup={s} />
          </li>
        ))}
      </ol>
    </div>
  );
}
