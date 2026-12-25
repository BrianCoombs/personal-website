import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { findFunApp, safeReturnPath } from '@/lib/for-fun/apps';
import { allowLoginAttempt, authConfigured, createSession, SESSION_COOKIE, SESSION_SECONDS, validSession, verifyPassword } from '@/lib/for-fun/security';
import { contentPolicy, galleryPage, loginPage, wrapApp } from '@/lib/for-fun/views';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Context = { params: Promise<{ path?: string[] }> };
const headers = {
  'Cache-Control': 'private, no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Vercel-CDN-Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'X-Frame-Options': 'DENY',
  'Vary': 'Cookie',
};

function htmlResponse(html: string, status = 200) {
  return new NextResponse(html, { status, headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': contentPolicy(html) } });
}

function redirect(location: string) {
  return new NextResponse(null, { status: 303, headers: { ...headers, Location: location } });
}

function cookieOptions(request: NextRequest) {
  return { httpOnly: true, secure: process.env.VERCEL === '1' || request.nextUrl.protocol === 'https:', sameSite: 'strict' as const, path: '/for-fun', maxAge: SESSION_SECONDS };
}

function sameOrigin(request: NextRequest) {
  // Next may normalize nextUrl to its internal hostname. Compare the browser's
  // Origin with the actual HTTP Host; Vercel supplies the trusted TLS protocol.
  const host = request.headers.get('host')?.toLowerCase();
  const protocol = request.headers.get('x-forwarded-proto')?.split(',')[0].trim() ?? request.nextUrl.protocol.replace(':', '');
  return !!host && request.headers.get('origin') === `${protocol}://${host}`;
}

export async function GET(request: NextRequest, context: Context) {
  const segments = (await context.params).path ?? [];
  const slug = segments.length === 2 && segments[0] === 'apps' ? segments[1] : null;
  const app = slug ? findFunApp(slug) : undefined;
  const next = app ? `/for-fun/apps/${app.slug}` : safeReturnPath(request.nextUrl.searchParams.get('next'));
  if (!authConfigured()) return htmlResponse(loginPage(next, 'This area is temporarily unavailable. Please try again later.'), 503);
  if (!validSession(request.cookies.get(SESSION_COOKIE)?.value)) {
    return segments.length ? redirect(`/for-fun?next=${encodeURIComponent(next)}`) : htmlResponse(loginPage(next));
  }
  if (!segments.length) return htmlResponse(galleryPage());
  if (!app) return new NextResponse('Not found', { status: 404, headers });
  // Registry lookup, not user input, controls the filesystem path. Nothing here is in /public.
  const html = await readFile(path.join(process.cwd(), 'private-apps', 'for-fun', app.file), 'utf8');
  return htmlResponse(wrapApp(html));
}

async function readForm(request: NextRequest) {
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) throw new Error('Invalid form');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Missing form');
  let bytes = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 4096) { await reader.cancel(); throw new Error('Form too large'); }
    chunks.push(value);
  }
  return new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
}

export async function POST(request: NextRequest, context: Context) {
  const action = ((await context.params).path ?? []).join('/');
  if (!['login', 'logout'].includes(action)) return new NextResponse('Not found', { status: 404, headers });
  // Browser form submissions include Origin; reject cross-site login/logout requests.
  if (!sameOrigin(request)) return new NextResponse('Forbidden', { status: 403, headers });
  if (action === 'logout') {
    const response = redirect('/for-fun');
    response.cookies.set(SESSION_COOKIE, '', { ...cookieOptions(request), maxAge: 0 });
    return response;
  }
  if (!authConfigured()) return htmlResponse(loginPage('/for-fun', 'This area is temporarily unavailable. Please try again later.'), 503);
  const client = request.headers.get('x-vercel-forwarded-for') ?? request.headers.get('x-forwarded-for') ?? 'local';
  if (!allowLoginAttempt(client)) {
    const response = htmlResponse(loginPage('/for-fun', 'Too many attempts. Please wait one minute and try again.'), 429);
    response.headers.set('Retry-After', '60');
    return response;
  }
  let form: URLSearchParams;
  try { form = await readForm(request); } catch { return new NextResponse('Invalid form', { status: 400, headers }); }
  const next = safeReturnPath(form.get('next'));
  if (!await verifyPassword(form.get('password') ?? '')) return htmlResponse(loginPage(next, 'That password did not match. Please try again.'), 401);
  const response = redirect(next);
  response.cookies.set(SESSION_COOKIE, createSession(), cookieOptions(request));
  return response;
}
