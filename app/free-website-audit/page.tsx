import type { Metadata } from 'next';
import { canonical, ogImage } from '@/lib/seo';
import LeadMagnetForm from '@/components/LeadMagnetForm';
import Link from 'next/link';
import HeroBackdrop from '@/components/HeroBackdrop';

export const metadata: Metadata = {
  title: 'Free Website Audit for Florida Businesses',
  description: 'Get a free custom Loom video audit of your website. We\'ll show you exactly why you\'re not getting leads and what to fix first. Delivered in 48 hours.',
  alternates: { canonical: canonical('/free-website-audit') },
  openGraph: {
    title: 'Free Website Audit for Florida Businesses',
    description: 'Get a free custom Loom video audit of your website. We\'ll show you exactly why you\'re not getting leads and what to fix first.',
    images: [ogImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Website Audit for Florida Businesses',
    description: 'Get a free custom Loom video audit of your website. Delivered in 48 hours.',
  },
};

export default function FreeWebsiteAudit() {
  return (
    <main>
      <section className="relative overflow-hidden bg-dark py-12 md:py-24">
        <HeroBackdrop />
        <div className="relative z-10 container-site max-w-2xl text-center">
          <p className="hero-eyebrow">Free Website Audit · Florida</p>
          <h1 className="text-[clamp(36px,5vw,64px)] font-normal text-white leading-[0.95] tracking-[0.01em] mb-5" style={{ fontFamily: 'var(--font-bebas)' }}>
            Find Out Exactly Why Your Website<br />
            <span className="text-gradient-accent">Isn&apos;t Getting You Leads.</span>
          </h1>
          <p className="text-white/55 text-[16px] leading-relaxed max-w-xl mx-auto">
            We&apos;ll record a custom Loom video walking through your site — what&apos;s hurting your rankings, what&apos;s costing you conversions, and the 3 things to fix first. Free. Delivered in 48 hours.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-site max-w-xl">
          <LeadMagnetForm type="website-audit" />

          <div className="mt-8 grid grid-cols-1 min-[480px]:grid-cols-3 gap-3 text-center">
            {[
              { number: '48h', label: 'Delivery Time' },
              { number: 'Free', label: 'No Charge Ever' },
              { number: 'Custom', label: 'Not a Generic Report' },
            ].map(s => (
              <div key={s.label} className="min-w-0 bg-[#f8f9fc] border border-[#e5e7eb] rounded-xl p-3 sm:p-4">
                <div className="text-[22px] font-extrabold text-dark">{s.number}</div>
                <div className="text-[11px] text-muted mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          <p className="text-center text-[13px] text-muted mt-8">
            Every audit is specific and actionable — not a generic checklist.
          </p>

          <h2 className="section-title text-[clamp(22px,3vw,30px)] mt-14 mb-4">What the Free Website Audit Covers</h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] text-muted leading-relaxed">
            <li>What a first-time visitor sees on a phone, and whether it&apos;s clear what you do and where</li>
            <li>How easy it is to call you or ask for a quote</li>
            <li>How quickly your pages load on mobile</li>
            <li>Whether Google can find your pages, and whether their titles match what people search for</li>
            <li>What builds trust on your site, and what&apos;s missing</li>
          </ul>
          <p className="text-[15px] text-muted leading-relaxed mt-5">
            It&apos;s for any Florida business with a website. I&apos;m based in Daytona Beach and record each video myself. Prefer to do it on your own? Use my{' '}
            <Link href="/blog/website-audit-checklist" className="text-accent font-semibold hover:underline">20-minute website audit checklist</Link>. If you mainly want to know where you show up on Google Maps, ask for the{' '}
            <Link href="/free-seo-audit" className="text-accent font-semibold hover:underline">free SEO audit</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
