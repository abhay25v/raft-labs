import Link from 'next/link';
import { loadStartups } from '../lib/startups';
import StartupCard from '../components/StartupCard';

export default function LandingPage() {
  const preview = loadStartups().slice(0, 4);
  return (
    <div className="space-y-16">
      <section className="container-section">
        <div className="max-w-3xl space-y-6">
          <h1 className="heading-xl">A Curated Index of Emerging Startups</h1>
          <p className="text-lg text-muted">Explore sectors, analyze funding rankings, and discover innovative companies. Built with Next.js 14, TypeScript, Tailwind, and static generation for lightning-fast performance.</p>
          <div className="flex gap-4">
            <Link href="/startups" className="btn">Browse Directory →</Link>
            <Link href="/rankings/top-funded" className="btn bg-accent text-white">View Rankings →</Link>
          </div>
        </div>
      </section>
      <section className="container-section">
        <h2 className="text-2xl font-semibold mb-6 tracking-tight">Preview</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {preview.map(s => <StartupCard key={s.slug} startup={s} />)}
        </div>
        <div className="mt-10">
          <Link href="/startups" className="text-sm text-accent hover:underline">See all startups →</Link>
        </div>
      </section>
    </div>
  );
}
