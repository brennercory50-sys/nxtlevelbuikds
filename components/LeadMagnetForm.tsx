'use client';

import { FormEvent, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { events } from '@/lib/gtag';
import { leadAttempt, type LeadAttempt } from '@/lib/lead-request';
import { leadMailto } from '@/lib/lead-fallback';
import LeadFallback from '@/components/LeadFallback';

interface Props {
  type: 'website-audit' | 'seo-audit';
}

export default function LeadMagnetForm({ type }: Props) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [mailto, setMailto] = useState('');
  const attemptRef = useRef<LeadAttempt | null>(null);

  const isWebsite = type === 'website-audit';

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      ...(isWebsite
        ? { website: formData.get('website') as string }
        : { businessName: formData.get('businessName') as string, city: formData.get('city') as string }),
      type,
    };

    setMailto(leadMailto(isWebsite ? 'Free website audit request' : 'Free SEO audit request', [
      ['Name', payload.name], ['Phone', payload.phone], ['Email', payload.email], ['Website', formData.get('website') as string | null],
      ['Business', formData.get('businessName') as string | null], ['City', formData.get('city') as string | null],
    ]));

    try {
      const attempt = leadAttempt(JSON.stringify(payload), attemptRef.current);
      attemptRef.current = attempt;
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': attempt.key },
        body: attempt.body,
      });

      if (res.ok && (await res.json()).success === true) {
        events.audit_request(type);
        if (typeof window !== 'undefined' && window.fbq) window.fbq('track', 'Lead');
        router.push(`/thank-you?type=${type}`);
      } else {
        setError('Something went wrong and your message was not sent. Please call or email instead.');
        setSubmitting(false);
      }
    } catch {
      setError('Network error. Your message may not have been sent. Please try again, call or email.');
      setSubmitting(false);
    }
  }

  return (
    <div className="min-w-0 bg-white border border-[#e5e7eb] rounded-2xl p-4 sm:p-8 shadow-sm">
      <h2 className="font-bold text-[20px] text-dark mb-2">
        {isWebsite ? 'Get Your Free Website Audit' : 'Get Your Free SEO Audit'}
      </h2>
      <p className="text-[13px] text-muted mb-6">
        {isWebsite
          ? 'Fill in your info and we\'ll send a custom Loom video review within 48 hours.'
          : 'Fill in your info and we\'ll send your ranking report within 48 hours.'}
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={type+'-name'} className="text-[12px] font-semibold text-dark block mb-1.5">Full Name *</label>
            <input id={type+'-name'} name="name" required type="text" autoComplete="name" placeholder="Your name"
              className="min-w-0 w-full bg-[#f8f9fc] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[14px] outline-none focus:border-accent transition-colors" />
          </div>
          <div>
            <label htmlFor={type+'-email'} className="text-[12px] font-semibold text-dark block mb-1.5">Email Address *</label>
            <input id={type+'-email'} name="email" required type="email" autoComplete="email" placeholder="Your email"
              className="min-w-0 w-full bg-[#f8f9fc] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[14px] outline-none focus:border-accent transition-colors" />
          </div>
        </div>
        <div>
          <label htmlFor={type+'-phone'} className="text-[12px] font-semibold text-dark block mb-1.5">Phone Number</label>
          <input id={type+'-phone'} name="phone" type="tel" autoComplete="tel" placeholder="(386) 555-0100"
            className="min-w-0 w-full bg-[#f8f9fc] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[14px] outline-none focus:border-accent transition-colors" />
        </div>
        {isWebsite ? (
          <div>
            <label htmlFor={type+'-website'} className="text-[12px] font-semibold text-dark block mb-1.5">Your Website URL *</label>
            <input id={type+'-website'} name="website" required type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder="yourbusiness.com"
              className="min-w-0 w-full bg-[#f8f9fc] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[14px] outline-none focus:border-accent transition-colors" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={type+'-businessName'} className="text-[12px] font-semibold text-dark block mb-1.5">Business Name *</label>
              <input id={type+'-businessName'} name="businessName" required type="text" autoComplete="organization" placeholder="Your business name"
                className="min-w-0 w-full bg-[#f8f9fc] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[14px] outline-none focus:border-accent transition-colors" />
            </div>
            <div>
              <label htmlFor={type+'-city'} className="text-[12px] font-semibold text-dark block mb-1.5">City / Service Area *</label>
              <input id={type+'-city'} name="city" required type="text" placeholder="Daytona Beach, FL"
                className="min-w-0 w-full bg-[#f8f9fc] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[14px] outline-none focus:border-accent transition-colors" />
            </div>
          </div>
        )}
        {error && <LeadFallback message={error} mailto={mailto} />}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-accent hover:bg-accent2 disabled:opacity-60 text-white font-bold text-[15px] py-4 rounded-xl transition-colors"
        >
          {submitting ? 'Sending…' : isWebsite ? 'Send Me the Audit →' : 'Get My SEO Report →'}
        </button>
        <p className="text-[11px] text-muted text-center">
          Or call us directly: <a href="tel:+13863164008" className="text-accent font-semibold">(386) 316-4008</a>
        </p>
      </form>
    </div>
  );
}
