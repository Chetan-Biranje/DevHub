import { NextResponse } from 'next/server';
import { config, cookieOptions, flowCookie } from '@devhub/auth';
import { digest, nonce, seal } from '@devhub/auth/crypto';
import { allow } from '@api/rate';

export async function GET() {
  const settings = config();
  if (!settings) return NextResponse.json({ error: 'GitHub sign-in is not configured.' }, { status: 503 });
  try {
    if (!await allow('oauth-start', 120, 60)) return NextResponse.json({ error: 'Try again in a minute.' }, { status: 429 });
    const verifier = nonce();
    const state = nonce();
    const url = new URL('https://github.com/login/oauth/authorize');
    url.search = new URLSearchParams({
      client_id: settings.clientId, redirect_uri: settings.origin + '/api/auth/callback',
      state, code_challenge: digest(verifier), code_challenge_method: 'S256', scope: '',
    }).toString();
    const response = NextResponse.redirect(url);
    response.cookies.set(flowCookie, seal(JSON.stringify({ state, verifier, expires: Date.now() + 600000 }), settings.key, flowCookie), cookieOptions(settings.secure, 600));
    return response;
  } catch {
    return NextResponse.json({ error: 'Sign-in is temporarily unavailable.' }, { status: 503 });
  }
}
