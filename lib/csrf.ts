import { NextResponse } from 'next/server';

export function validateOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl || (!origin && !referer)) return false;
  try {
    const configured = new URL(siteUrl).origin;
    const allowed = new Set([configured]);
    if (configured === 'https://nxtlevelbuilds.com' || configured === 'https://www.nxtlevelbuilds.com') {
      allowed.add('https://nxtlevelbuilds.com');
      allowed.add('https://www.nxtlevelbuilds.com');
    }
    if (process.env.NODE_ENV !== 'production') {
      allowed.add('http://localhost:3000');
      allowed.add('http://localhost:3001');
    }
    const actual = new URL(origin || referer!);
    return (!origin || origin === actual.origin) && allowed.has(actual.origin);
  } catch { return false; }
}

export function csrfError() {
  return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
}
