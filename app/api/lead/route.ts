import { leadEmailKey, sendLeadEmail } from '@/lib/lead-email';
import { NextRequest, NextResponse } from 'next/server';
import { escapeHtml, sanitizeUrl } from '@/lib/escape';
import { leadSchema } from '@/lib/schemas';
import { rateLimit } from '@/lib/rate-limit';
import { validateOrigin, csrfError } from '@/lib/csrf';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!validateOrigin(req)) return csrfError();
  const ip = req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? 'unknown';
  const { allowed, remaining } = rateLimit(`lead:${ip}`, 5, 60000);
  if (!allowed) {
    return NextResponse.json({ error: 'Too many requests. Please wait before submitting again.' }, { status: 429, headers: { 'X-RateLimit-Remaining': '0' } });
  }

  const body = await req.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const { name, email, phone, website, businessName, city, type } = parsed.data;

  const safe = (s: string) => escapeHtml(s);
  const safeUrl = (s: string) => escapeHtml(sanitizeUrl(s));
  const key = leadEmailKey(req, 'audit');
  const isWebsite = type === 'website-audit';
  const isAI = type === 'ai-assessment';
  const label = isWebsite ? 'Website Audit' : isAI ? 'AI Automation Assessment' : 'SEO Audit';
  const subject = isAI ? `New AI Automation Assessment — ${safe(name)}` : isWebsite
    ? `New Website Audit Request — ${safe(name)} (${website ? safe(website) : 'no URL provided'})`
    : `New SEO Audit Request — ${safe(name)} (${businessName ? safe(businessName) : 'no business name'})`;

  // Send owner notification (critical path)
  try {
    await sendLeadEmail({
      from: 'NXT Level Builds <hello@nxtlevelbuilds.com>',
      to: 'hello@nxtlevelbuilds.com',
      replyTo: email,
      subject,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#1a6eff;border-bottom:2px solid #1a6eff;padding-bottom:8px;">
            ${label} Request
          </h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;font-weight:bold;width:140px;">Name:</td><td>${safe(name)}</td></tr>
            <tr><td style="padding:8px 0;font-weight:bold;">Email:</td><td><a href="mailto:${safe(email)}">${safe(email)}</a></td></tr>
            <tr><td style="padding:8px 0;font-weight:bold;">Phone:</td><td>${safe(phone) || 'Not provided'}</td></tr>
            ${isWebsite || isAI
              ? `<tr><td style="padding:8px 0;font-weight:bold;">Website:</td><td><a href="${safeUrl(website)}">${safe(website)}</a></td></tr>`
              : `<tr><td style="padding:8px 0;font-weight:bold;">Business:</td><td>${safe(businessName)}</td></tr>
                 <tr><td style="padding:8px 0;font-weight:bold;">City:</td><td>${safe(city)}</td></tr>`
            }
          </table>
        </div>
      `,
    }, `${key}/owner`);
  } catch {
    console.warn('Owner lead email unavailable');
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }

  // Confirm to lead (non-critical — owner already has the data)
  try {
    await sendLeadEmail({
      from: 'Cory at NXT Level Builds <hello@nxtlevelbuilds.com>',
      to: email,
      subject: isAI ? 'Got your AI automation assessment request' : isWebsite
        ? `Got your website audit request — reviewing ${safe(website) || 'your site'} now`
        : `Got your SEO audit request — analyzing ${safe(businessName) || 'your business'} now`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#374151;">
          <p>Hey ${safe(name)},</p>
          <p>Got your ${label.toLowerCase()} request.</p>
          ${isAI ? `<p>We'll contact you to discuss your business and automation needs.</p>` : `<p>We'll ${isWebsite ? 'review your site and send back a custom Loom video' : 'pull your Google Maps rankings and put together your ranking report'} within 48 hours.</p>`}
          <p>In the meantime, feel free to call or text us directly:<br>
          <strong><a href="tel:+13863164008" style="color:#1a6eff;">(386) 316-4008</a></strong></p>
          <p>— Cory<br>NXT Level Builds</p>
        </div>
      `,
    }, `${key}/confirmation`);
  } catch {
    console.warn('Lead confirmation email unavailable');
  }

  return NextResponse.json({ success: true });
}
