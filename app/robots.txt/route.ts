import { NextResponse } from 'next/server';

export function GET() {
  const content = `User-agent: *\nAllow: /\nSitemap: https://example.com/sitemap.xml`;
  return new NextResponse(content, {
    headers: { 'Content-Type': 'text/plain' }
  });
}
