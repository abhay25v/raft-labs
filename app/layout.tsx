import './globals.css';
import type { Metadata } from 'next';
import ThemeProvider from '../components/ThemeProvider';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
// import localFont from 'next/font/local';
import { Inter } from 'next/font/google';

const sans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: {
    default: 'Startup Directory – Curated Innovation Index',
    template: '%s · Startup Directory'
  },
  description: 'Explore a curated directory of emerging startups across sectors with funding data and rankings.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Startup Directory',
    description: 'Browse startups, sectors and funding rankings.',
    url: 'https://example.com',
    siteName: 'Startup Directory',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Startup Directory',
    description: 'Browse startups, sectors and funding rankings.'
  },
  keywords: ['startups', 'funding', 'innovation', 'directory'],
  robots: { index: true, follow: true }
};

// ...existing code...
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={sans.variable}>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Navbar />
          {/* Replace `container` with explicit, symmetric padding */}
          <main className="flex-1 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
// ...existing code...