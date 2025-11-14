"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/startups', label: 'Startups' },
  { href: '/rankings/top-funded', label: 'Top Funded' }
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 dark:bg-black/40 border-b border-border">
      <nav className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight">Startup Directory</Link>
        <div className="flex items-center gap-6">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors hover:text-accent ${pathname === item.href ? 'text-accent font-medium' : 'text-muted'}`}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
