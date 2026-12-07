import { NextRequest, NextResponse } from 'next/server';
import { config, cookieOptions, sessionCookie } from '@devhub/auth';
import { digest } from '@devhub/auth/crypto';
import { db } from '@devhub/database';

export async function POST(request: NextRequest) {
  const settings = config();
  if (!settings || request.headers.get('origin') !== settings.origin) {
    return NextResponse.json({ error: 'Invalid origin.' }, { status: 403 });
  }
  const handle = request.cookies.get(sessionCookie)?.value;
  if (handle) {
    await db.$transaction(async transaction => {
      const key = digest(handle);
      const entry = await transaction.session.findUnique({ where: { digest: key } });
      const { count } = await transaction.session.deleteMany({ where: { digest: key } });
      if (entry && count) await transaction.auditEvent.create({ data: { userId: entry.userId, action: 'session.ended' } });
    });
  }
  const response = NextResponse.redirect(settings.origin, 303);
  response.cookies.set(sessionCookie, '', cookieOptions(settings.secure, 0));
  return response;
}
