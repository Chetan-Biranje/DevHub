import { NextRequest, NextResponse } from 'next/server';
import { config, cookieOptions, flowCookie, sessionCookie, sessionSeconds } from '@devhub/auth';
import { digest, nonce, seal, unseal } from '@devhub/auth/crypto';
import { db } from '@devhub/database';
import { github } from '@devhub/github';

export async function GET(request: NextRequest) {
  const settings = config();
  if (!settings) return NextResponse.json({ error: 'Sign-in unavailable.' }, { status: 503 });
  const response = NextResponse.redirect(settings.origin + '/?auth=failed');
  response.cookies.set(flowCookie, '', cookieOptions(settings.secure, 0));
  try {
    const state = request.nextUrl.searchParams.get('state');
    const code = request.nextUrl.searchParams.get('code');
    const flow = JSON.parse(unseal(request.cookies.get(flowCookie)?.value ?? '', settings.key, flowCookie));
    if (!code || !state || flow.state !== state || Date.now() >= flow.expires) return response;
    const exchange = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
      headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: settings.clientId, client_secret: settings.secret, code,
        redirect_uri: settings.origin + '/api/auth/callback', code_verifier: flow.verifier,
      }),
    });
    if (!exchange.ok) return response;
    const { access_token: token, scope } = await exchange.json();
    if (typeof token !== 'string' || !token || scope !== '') return response;
    const { data: profile } = await github<{ id: number; login: string }>('/user', token);
    if (!Number.isSafeInteger(profile.id) || profile.id <= 0 || typeof profile.login !== 'string') return response;
    const handle = nonce();
    const id = String(profile.id);
    const sessionDigest = digest(handle);
    await db.$transaction([
      db.user.upsert({ where: { id }, create: { id, login: profile.login }, update: { login: profile.login } }),
      db.session.deleteMany({ where: { OR: [{ userId: id, expiresAt: { lte: new Date() } }, { digest: digest(request.cookies.get(sessionCookie)?.value ?? '') }] } }),
      db.session.create({ data: { userId: id, digest: sessionDigest, credential: seal(token, settings.key, sessionDigest), expiresAt: new Date(Date.now() + sessionSeconds * 1000) } }),
      db.auditEvent.create({ data: { userId: id, action: 'session.created' } }),
    ]);
    response.headers.set('Location', settings.origin + '/');
    response.cookies.set(sessionCookie, handle, cookieOptions(settings.secure, sessionSeconds));
  } catch {
    // Keep provider errors and credentials out of responses and logs.
  }
  return response;
}
