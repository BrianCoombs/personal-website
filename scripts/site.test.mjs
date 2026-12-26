// Runs against a built site: npm run build && npm start, then npm test.
// SITE_URL=https://... tests another copy.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';

const base = process.env.SITE_URL ?? 'http://127.0.0.1:3000';
const get = path => fetch(base + path, { redirect: 'manual' });

test('blackjack is public and keeps its safe headers', async () => {
  const response = await get('/blackjack');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/html/);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('x-frame-options'), 'DENY');
  assert.equal(response.headers.get('referrer-policy'), 'same-origin');
  assert.equal(response.headers.get('set-cookie'), null);

  const html = await response.text();
  const policy = response.headers.get('content-security-policy');
  assert.match(policy, /connect-src 'none'/);
  assert.match(policy, /frame-ancestors 'none'/);
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(scripts.length > 0);
  for (const [, code] of scripts) {
    assert.ok(policy.includes(createHash('sha256').update(code).digest('base64')), 'every script is allowed by the policy');
  }
  // Saved games live under these names; renaming them loses people's sessions.
  for (const key of ['blackjack-tracker-v1', 'blackjack-simulator-v1', 'blackjack-view']) assert.ok(html.includes(key));
  assert.ok(html.includes('href="/#projects"'));
});

test('old blackjack addresses redirect', async () => {
  for (const [from, to] of [['/for-fun/apps/blackjack', '/blackjack'], ['/for-fun/blackjack', '/blackjack'], ['/for-fun', '/#projects']]) {
    const response = await get(from);
    assert.equal(response.status, 308, from);
    const location = new URL(response.headers.get('location'), base);
    assert.equal(location.pathname + location.hash, to);
  }
  assert.equal((await get('/for-fun/login')).status, 404);
});

test('home page links every project without scripts and leaves the duck out', async () => {
  const html = await (await get('/')).text();
  for (const href of ['/poker', '/blackjack', '/dice', '/sushi', 'https://pickflick.vercel.app/', 'https://intern.house/', 'https://foundcom.org/home-for-the-holidays/']) assert.ok(html.includes(`href="${href}"`), href);
  assert.doesNotMatch(html, /duck/i);
  // Every picture and clip the cards point at is really there.
  for (const [, file] of html.matchAll(/(?:src="|url=)((?:\/|%2F)projects(?:\/|%2F)[\w.-]+)/g)) {
    assert.equal((await get(decodeURIComponent(file))).status, 200, file);
  }
});

test('the other pages still load', async () => {
  for (const path of ['/dice', '/blog', '/blog/welcome-to-my-blog', '/privacy', '/tc', '/workout-coach', '/workout-coach/privacy']) {
    assert.equal((await get(path)).status, 200, path);
  }
});

test('a wrong address gets the site\'s own 404 page', async () => {
  const response = await get('/no-such-page');
  assert.equal(response.status, 404);
  assert.match(await response.text(), /nothing at this address/);
});
