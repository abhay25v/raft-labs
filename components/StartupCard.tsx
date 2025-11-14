import Link from 'next/link';
import { Startup } from '../types/startup';

interface Props { startup: Startup; }

export default function StartupCard({ startup }: Props) {
  return (
    <Link href={`/startups/${startup.slug}`} className="card-base p-5 flex flex-col gap-4 group">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-accent/40 to-accent/10 flex items-center justify-center text-xs font-medium text-accent">
          {startup.name.slice(0,1)}
        </div>
        <div>
          <h3 className="font-semibold text-lg tracking-tight group-hover:text-accent transition-colors">{startup.name}</h3>
          <p className="text-xs uppercase text-muted">{startup.sector}</p>
        </div>
      </div>
      <p className="text-sm text-muted line-clamp-3">{startup.description}</p>
      <div className="flex items-center justify-between text-xs">
        <span className="rounded-full bg-border/70 px-3 py-1">${startup.funding}M funding</span>
        <span className="text-muted">HQ: {startup.hq}</span>
      </div>
    </Link>
  );
}
