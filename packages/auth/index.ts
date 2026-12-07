import { cookies } from 'next/headers';
import { db } from '../database';
import { digest, unseal } from './crypto';

export const sessionCookie = 'devhub_session';
export const flowCookie = 'devhub_oauth';
export const sessionSeconds = 8 * 60 * 60;

export function config() {
  const { APP_ORIGIN, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, CREDENTIAL_KEY, DATABASE_URL, REDIS_URL } = process.env;
  if (!APP_ORIGIN || !GITHUB_CLIENT_ID || !GITHUB_CLIENT_SECRET || !CREDENTIAL_KEY || !DATABASE_URL || !REDIS_URL) return null;
  let origin: URL;
  try { origin = new URL(APP_ORIGIN); } catch { return null; }
  const secure = origin.protocol === 'https:';
  const loopback = origin.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname);
  if ((!secure && !loopback) || origin.origin !== APP_ORIGIN || !/^[0-9a-f]{64}$/i.test(CREDENTIAL_KEY)) return null;
  return { origin: origin.origin, secure, clientId: GITHUB_CLIENT_ID, secret: GITHUB_CLIENT_SECRET, key: Buffer.from(CREDENTIAL_KEY, 'hex') };
}

export function cookieOptions(secure: boolean, maxAge: number) {
  return { httpOnly: true, secure, sameSite: 'lax' as const, path: '/', maxAge };
}

export async function session() {
  const settings = config();
  const handle = (await cookies()).get(sessionCookie)?.value;
  if (!settings || !handle || !/^[\w-]{43}$/.test(handle)) return null;
  const entry = await db.session.findUnique({ where: { digest: digest(handle) }, include: { user: true } });
  if (!entry || entry.expiresAt <= new Date()) return null;
  return { user: entry.user, token: () => unseal(entry.credential, settings.key, entry.digest) };
}
