import assert from 'node:assert/strict';
import test from 'node:test';
import { randomBytes } from 'node:crypto';
import { hashPassword, verifyPassword, authConfigured, createSession, validSession, SESSION_SECONDS, allowLoginAttempt } from '../lib/for-fun/security.ts';
import { safeReturnPath } from '../lib/for-fun/apps.ts';

test('password verification, signed cookies, rotation, expiry, redirects, and throttling', async () => {
  const originalHash = process.env.FOR_FUN_PASSWORD_HASH;
  const originalSecret = process.env.FOR_FUN_SESSION_SECRET;
  try {
    delete process.env.FOR_FUN_PASSWORD_HASH;
    delete process.env.FOR_FUN_SESSION_SECRET;
    assert.equal(authConfigured(), false);
    assert.equal(validSession('anything'), false);
    assert.equal(await verifyPassword('anything'), false);
    const password = randomBytes(20).toString('hex');
    process.env.FOR_FUN_PASSWORD_HASH = await hashPassword(password);
    process.env.FOR_FUN_SESSION_SECRET = randomBytes(32).toString('hex');
    assert.equal(authConfigured(), true);
    assert.equal(await verifyPassword(password), true);
    assert.equal(await verifyPassword('wrong'), false);
    assert.equal(await verifyPassword('x'.repeat(1000)), false);
    const now = 1789900000000;
    const token = createSession(now);
    assert.equal(validSession(token, now), true);
    assert.equal(validSession(token + 'x', now), false);
    assert.equal(validSession(token.replace('v1.', 'v2.'), now), false);
    assert.equal(validSession(token.slice(0, -1) + (token.endsWith('A') ? 'B' : 'A'), now), false);
    assert.equal(validSession(token, now + SESSION_SECONDS * 1000), false);
    process.env.FOR_FUN_PASSWORD_HASH = await hashPassword('rotated');
    assert.equal(validSession(token, now), false);
    assert.equal(safeReturnPath('/for-fun/apps/blackjack'), '/for-fun/apps/blackjack');
    for (const path of ['https://example.com', '//example.com', '/for-fun/../privacy', '/for-fun/apps/unknown', '/for-fun/apps/blackjack?redirect=evil']) assert.equal(safeReturnPath(path), '/for-fun');
    for (let i = 0; i < 10; i++) assert.equal(allowLoginAttempt('test', now), true);
    assert.equal(allowLoginAttempt('test', now), false);
    assert.equal(allowLoginAttempt('test', now + 60_001), true);
  } finally {
    if (originalHash === undefined) delete process.env.FOR_FUN_PASSWORD_HASH; else process.env.FOR_FUN_PASSWORD_HASH = originalHash;
    if (originalSecret === undefined) delete process.env.FOR_FUN_SESSION_SECRET; else process.env.FOR_FUN_SESSION_SECRET = originalSecret;
  }
});
