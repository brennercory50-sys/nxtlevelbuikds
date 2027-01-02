import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import HeroBackdrop from '@/components/HeroBackdrop';
import { canonical, ogImage } from '@/lib/seo';

const title = 'Privacy Policy';
const description = 'What NXT Level Builds collects when you use this website or send a form, what it is used for, who processes it, and how to have it deleted.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonical('/privacy') },
  openGraph: { title, description, images: [ogImage()] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
};

// Keep this in step with what the site really does: lib/lead-email.ts (email),
// components/Analytics.tsx (analytics), components/chat (chat) and /coaster.
const sections: { heading: string; body: ReactNode }[] = [
  {
    heading: 'What you send me',
    body: <p>When you use the contact form, a free audit form or the chat form, I receive what you type in: your name, email, phone number, business details, website, budget, timeline and message. I only ask for what I need to reply and prepare a quote or audit.</p>,
  },
  {
    heading: 'What is collected automatically',
    body: <>
      <p>This site can use Google Analytics, which sets cookies and records things like the pages you visit, your approximate location, your device type and how you found the site. The hosting provider also keeps standard server logs, which include IP addresses, to run and protect the site.</p>
      <p>The chat and pop-ups save small notes in your browser, such as your recent chat or that you closed an offer, so you don&apos;t see the same thing twice. You can clear them in your browser settings.</p>
    </>,
  },
  {
    heading: 'How it is used',
    body: <p>To answer you, prepare quotes and audits, do the work you hire me for, and understand which pages are useful. I don&apos;t sell your personal information.</p>,
  },
  {
    heading: 'Who processes it',
    body: <>
      <p>These services handle data for this site: Railway (hosting), Resend (delivering form messages by email) and Google (analytics).</p>
      <p>The free business ideas tool sends the business name or description you type to a search service (Tavily) and an AI service (Groq) to create its suggestions. Please don&apos;t enter private information there.</p>
    </>,
  },
  {
    heading: 'Your choices',
    body: <p>You can ask for a copy of what you sent, ask for a correction, or ask for it to be deleted. Email <a className="text-accent font-semibold underline" href="mailto:hello@nxtlevelbuilds.com">hello@nxtlevelbuilds.com</a> or call <a className="text-accent font-semibold underline" href="tel:+13863164008">(386) 316-4008</a>. To opt out of Google Analytics on every site, use Google&apos;s <a className="text-accent font-semibold underline" href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">browser add-on</a>.</p>,
  },
  {
    heading: 'Children and changes',
    body: <p>This site is for business owners and is not directed at children under 13. If this policy changes, the new version will be posted here with a new date.</p>,
  },
];

export default function Privacy() {
  return (
    <main>
      <section className="relative overflow-hidden bg-dark py-12 md:py-20">
        <HeroBackdrop />
        <div className="relative z-10 container-site max-w-3xl">
          <h1 className="text-[clamp(40px,6vw,72px)] font-normal text-white leading-[0.95] tracking-[0.01em]" style={{ fontFamily: 'var(--font-bebas)' }}>
            Privacy Policy
          </h1>
          <p className="text-white/75 text-[15px] mt-4">Last updated January 1, 2027</p>
        </div>
      </section>
      <section className="bg-white py-14 md:py-20">
        <div className="container-site max-w-3xl space-y-10">
          {sections.map(s => (
            <div key={s.heading}>
              <h2 className="font-bold text-[20px] text-dark mb-3">{s.heading}</h2>
              <div className="space-y-3 text-[15px] text-muted leading-relaxed">{s.body}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
