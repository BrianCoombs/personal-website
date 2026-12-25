import { createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

export const SESSION_COOKIE = 'for_fun_session';
export const SESSION_SECONDS = 60 * 60 * 24 * 7;

function derive(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (error, key) => error ? reject(error) : resolve(key));
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  return `scrypt$${salt}$${(await derive(password, salt)).toString('hex')}`;
}

export function authConfigured() {
  return /^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/.test(process.env.FOR_FUN_PASSWORD_HASH ?? '') &&
    (process.env.FOR_FUN_SESSION_SECRET?.length ?? 0) >= 32;
}

export async function verifyPassword(password: string) {
  if (!authConfigured() || !password || Buffer.byteLength(password) > 256) return false;
  const [, salt, expected] = process.env.FOR_FUN_PASSWORD_HASH!.split('$');
  return timingSafeEqual(await derive(password, salt), Buffer.from(expected, 'hex'));
}

function signature(payload: string) {
  // Changing either secret invalidates all previously issued sessions.
  return createHmac('sha256', `${process.env.FOR_FUN_SESSION_SECRET}:${process.env.FOR_FUN_PASSWORD_HASH}`)
    .update(payload).digest('base64url');
}

export function createSession(now = Date.now()) {
  if (!authConfigured()) throw new Error('For Fun authentication is not configured');
  const payload = `v1.${Math.floor(now / 1000) + SESSION_SECONDS}.${randomBytes(16).toString('hex')}`;
  return `${payload}.${signature(payload)}`;
}

export function validSession(token: string | undefined, now = Date.now()) {
  if (!authConfigured() || !token || !/^v1\.\d{10}\.[a-f0-9]{32}\.[A-Za-z0-9_-]{43}$/.test(token)) return false;
  const [version, expires, nonce, supplied] = token.split('.');
  const seconds = Math.floor(now / 1000);
  if (+expires <= seconds || +expires > seconds + SESSION_SECONDS) return false;
  return timingSafeEqual(Buffer.from(supplied), Buffer.from(signature(`${version}.${expires}.${nonce}`)));
}

// Additional per-instance throttling. The password verifier and signed session
// are the security boundary; this is not a distributed rate-limit guarantee.
const attempts = new Map<string, { count: number; resets: number }>();
export function allowLoginAttempt(key: string, now = Date.now()) {
  for (const [ip, value] of attempts) if (value.resets <= now) attempts.delete(ip);
  const current = attempts.get(key);
  if (current && current.count >= 10) return false;
  if (!current && attempts.size >= 2000) return false;
  attempts.set(key, { count: (current?.count ?? 0) + 1, resets: current?.resets ?? now + 60_000 });
  return true;
}
