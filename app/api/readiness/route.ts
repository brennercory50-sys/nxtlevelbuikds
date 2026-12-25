import { NextResponse } from 'next/server';
import { leadOutboxReady } from '@/lib/lead-outbox';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export function GET() {
  const live = process.env.RAILWAY_ENVIRONMENT_NAME === 'production' && process.env.RAILWAY_GIT_BRANCH === 'master';
  const ok = !live || (leadOutboxReady() && Boolean(process.env.RESEND_API_KEY?.trim()));
  return NextResponse.json({ ok }, { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } });
}
