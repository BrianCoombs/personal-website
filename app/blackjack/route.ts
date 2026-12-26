import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { contentPolicy, withHomeLink } from '@/lib/blackjack';

// Rendered once at build time, then served as a static page.
export const dynamic = 'force-static';

export async function GET() {
  const html = withHomeLink(await readFile(path.join(process.cwd(), 'content', 'blackjack.html'), 'utf8'));
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': contentPolicy(html),
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'same-origin',
    },
  });
}
