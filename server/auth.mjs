import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const SESSION_COOKIE_NAME = 'codeviva_session';
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

let cachedSecret = null;

/**
 * Load or generate a persistent HMAC signing secret stored outside frontend assets.
 */
export function getSessionSecret(dataDir) {
  if (process.env.CODEVIVA_SESSION_SECRET) {
    return process.env.CODEVIVA_SESSION_SECRET;
  }
  if (cachedSecret) {
    return cachedSecret;
  }

  fs.mkdirSync(dataDir, { recursive: true });
  const secretPath = path.join(dataDir, '.session_secret');
  if (fs.existsSync(secretPath)) {
    const existing = fs.readFileSync(secretPath, 'utf8').trim();
    if (existing.length >= 32) {
      cachedSecret = existing;
      return cachedSecret;
    }
  }

  const generated = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(secretPath, generated, { encoding: 'utf8', mode: 0o600 });
  cachedSecret = generated;
  return cachedSecret;
}

/**
 * Hash a secret (roll number initial credential, private password, or reset code) using scrypt.
 */
export function hashCredential(secret, existingSalt) {
  const salt = existingSalt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(secret), salt, 64).toString('hex');
  return { hash: derived, salt };
}

/**
 * Timing-safe verification of a credential against a stored scrypt hash and salt.
 */
export function verifyCredential(secret, storedHash, storedSalt) {
  if (!secret || !storedHash || !storedSalt) return false;
  try {
    const derived = crypto.scryptSync(String(secret), storedSalt, 64);
    const expected = Buffer.from(storedHash, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function generateSessionToken() {
  return crypto.randomBytes(32).toString('hex');
}

export function hashToken(rawToken) {
  return crypto.createHash('sha256').update(String(rawToken)).digest('hex');
}

export function signSessionCookieValue(rawToken, secret) {
  const signature = crypto
    .createHmac('sha256', secret)
    .update(rawToken)
    .digest('hex');
  return `${rawToken}.${signature}`;
}

export function verifySessionCookieValue(cookieValue, secret) {
  if (!cookieValue || typeof cookieValue !== 'string') return null;
  const dotIdx = cookieValue.indexOf('.');
  if (dotIdx <= 0) return null;

  const rawToken = cookieValue.slice(0, dotIdx);
  const providedSig = cookieValue.slice(dotIdx + 1);
  if (!rawToken || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(rawToken)
    .digest('hex');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  return rawToken;
}

export function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return cookies;
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx > 0) {
      const key = pair.slice(0, idx).trim();
      const val = pair.slice(idx + 1).trim();
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

export function buildSessionCookie(value, maxAgeSeconds) {
  const isProd = process.env.NODE_ENV === 'production' && process.env.ALLOW_INSECURE_COOKIES !== '1';
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (isProd && process.env.HTTPS === 'true') {
    parts.push('Secure');
  }
  return parts.join('; ');
}
