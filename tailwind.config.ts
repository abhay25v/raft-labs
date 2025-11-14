import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.json'
  ],
  theme: {
    // Add this block
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1rem',
        md: '2rem',
        lg: '2rem',
        xl: '2rem',
        '2xl': '2rem',
      },
    },
    extend: {
      colors: {
        accent: 'hsl(var(--accent) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        border: 'hsl(var(--border) / <alpha-value>)',
        fg: 'hsl(var(--fg) / <alpha-value>)',
        bg: 'hsl(var(--bg) / <alpha-value>)',
        'border-color': 'hsl(var(--border) / 1)'
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(0,0,0,0.08)',
        glow: '0 0 0 1px hsl(var(--accent) / 0.4), 0 6px 32px -8px hsl(var(--accent) / 0.5)'
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.4,0,.2,1)'
      },
    },
  },
  plugins: []
};

export default config;