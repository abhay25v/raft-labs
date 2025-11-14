"use client";
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9"/>;
  const isDark = theme === 'dark';
  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="rounded-full border border-border w-9 h-9 flex items-center justify-center text-sm hover:bg-border/60 transition-colors"
    >
      {isDark ? '🌙' : '☀️'}
    </button>
  );
}
