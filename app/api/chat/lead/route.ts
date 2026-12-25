import { NextRequest, NextResponse } from 'next/server';
import { getConversation, updateConversation } from '@/lib/chat/store';
import { leadEmailKey, sendLeadEmail } from '@/lib/lead-email';
import type { Conversation } from '@/lib/chat/types';
import { scoreLead, generateLeadEmailHtml } from '@/lib/chat/config';
import { chatLeadSchema } from '@/lib/schemas';
import { rateLimit } from '@/lib/rate-limit';
import { validateOrigin, csrfError } from '@/lib/csrf';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!validateOrigin(req)) return csrfError();
  const ip = req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? 'unknown';
  const { allowed, remaining } = rateLimit(`chat-lead:${ip}`, 3, 60000);
  if (!allowed) {
    return NextResponse.json({ error: 'Too many requests. Please wait before submitting again.' }, { status: 429, headers: { 'X-RateLimit-Remaining': '0' } });
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = chatLeadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    const { conversationId, lead, context } = parsed.data;
    const stored = getConversation(conversationId);
    // The bounded client snapshot is advisory scoring context only. A server
    // restart or expired conversation must not discard a valid lead.
    const conversation: Conversation = {
      id: conversationId, status: 'active', createdAt: Date.now(), updatedAt: Date.now(),
      ...stored,
      messages: context ? context.map((m, i) => ({ ...m, id: String(i), timestamp: 0 })) : stored?.messages ?? [],
    };
    const score = scoreLead(lead, conversation);

    const services = ['website', 'seo', 'google ads', 'automation', 'crm', 'lead generation', 'chatbot'];
    const mentionedServices = services.filter(s =>
      conversation.messages.some(m => m.content.toLowerCase().includes(s))
    );

    const recommendation = mentionedServices.length > 0
      ? `${mentionedServices.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ')}`
      : 'Web Design & Digital Marketing';

    try {
      await sendLeadEmail({
        from: 'NXT Level Builds <hello@nxtlevelbuilds.com>',
        to: 'hello@nxtlevelbuilds.com',
        replyTo: lead.email,
        subject: `🔥 Chat Lead: ${lead.name} — ${lead.company} (${score.tier.toUpperCase()} — ${score.total}/100)`,
        html: generateLeadEmailHtml(lead, score),
      }, leadEmailKey(req, 'chat') + '/owner');
    } catch {
      console.warn('Chat owner lead email unavailable');
      return NextResponse.json({ error: 'Unable to send. Please call (386) 316-4008.' }, { status: 503 });
    }
    if (getConversation(conversationId)) {
      updateConversation(conversationId, { lead, score, status: score.tier === 'hot' ? 'qualified' : 'active' });
    }

    return NextResponse.json({
      success: true,
      score,
      recommendation,
      bookingUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/nxtlevelbuilds/consultation',
    });
  } catch {
    console.warn('Chat lead request failed');
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
