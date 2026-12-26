import { createHash } from 'node:crypto';

// The game is one self-contained HTML file (content/blackjack.html, built in
// BrianCoombs/blackjack). This adds the link home; the file itself stays untouched.
export function withHomeLink(html: string) {
  const link = `<nav aria-label="Site" style="max-width:920px;margin:0 auto;padding:16px 24px 0;font-size:14px"><a href="/#projects" style="display:inline-block;padding:8px 0;color:#173c32;text-underline-offset:4px">← bcoombs.com</a></nav>`;
  return html.replace('<body>', () => `<body>${link}`);
}

// Only this file's own inline scripts may run, and it can't talk to the network.
export function contentPolicy(html: string) {
  const scripts = Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi), match => `'sha256-${createHash('sha256').update(match[1]).digest('base64')}'`);
  return `default-src 'self'; script-src ${scripts.length ? scripts.join(' ') : "'none'"}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'`;
}
