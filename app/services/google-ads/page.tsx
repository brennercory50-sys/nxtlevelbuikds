import type { Metadata } from 'next';
import Link from 'next/link';
import { canonical, ogImage } from '@/lib/seo';
import HeroBackdrop from '@/components/HeroBackdrop';
import ServiceScene from '@/components/immersive/ServiceScene';
import immersive from '@/components/immersive/immersive.module.css';

export const metadata: Metadata = {
  title: 'Google Ads Management in Daytona Beach',
  description: 'Google Ads management for Daytona Beach businesses. Search, LSA, and Display campaigns built for ROI — every dollar tracked, every campaign optimized.',
  alternates: { canonical: canonical('/services/google-ads') },
  openGraph: {
    title: 'Google Ads Management in Daytona Beach',
    description: 'Google Ads management for Daytona Beach businesses. Search, LSA, and Display campaigns built for ROI — every dollar tracked, every campaign optimized.',
    images: [ogImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Google Ads Management in Daytona Beach',
    description: 'Google Ads management for Daytona Beach businesses. Search, LSA, and Display campaigns built for ROI.',
  },
};

const deliverables = [
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>, title: 'Campaign Strategy & Setup', desc: 'Full account architecture built for your market — the right keywords, match types, and ad groups from day one.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>, title: 'Keyword Research', desc: 'Deep competitive research to find the terms your customers search and your competitors miss.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>, title: 'Local Services Ads (LSA)', desc: 'Google Guaranteed placement at the very top. We set it up, optimize it, and dispute bad leads.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>, title: 'Negative Keyword Management', desc: 'We cut the waste. Ongoing negative keyword management keeps your spend on buyers, not browsers.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.2a16 16 0 0 0 6.29 6.29l.61-.61a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, title: 'CallRail Integration', desc: 'Full call tracking so you know exactly which keywords and ads are driving real phone leads.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>, title: 'Monthly Reporting', desc: 'Clear, jargon-free reports. You see your spend, leads, cost per lead, and ROAS every month.' },
];

const process = [
  { n: '01', title: 'Account Audit', desc: 'We tear down your existing setup (or start fresh) with a full keyword, bidding, and competitor audit.' },
  { n: '02', title: 'Strategy & Build', desc: 'We build the campaign structure, write ad copy, and set up conversion tracking before spending a dollar.' },
  { n: '03', title: 'Launch & Optimize', desc: 'We launch, monitor daily, and optimize relentlessly — bids, copy, landing pages — based on real conversion data.' },
  { n: '04', title: 'Report & Scale', desc: 'Monthly reports with clear ROI. When the numbers are right, we scale the budget and compound your results.' },
];


export default function GoogleAds() {
  return (
    <main>
      {/* Hero */}
      <section className={`relative overflow-hidden ${immersive.compactServiceHero}`}>
        <HeroBackdrop />
        <div className={`container-site relative z-10 ${immersive.serviceHeroGrid}`}>
          <div className={immersive.serviceIntro}>
          <Link href="/services" className="min-h-[44px] inline-flex items-center gap-1.5 text-white/70 hover:text-white text-[12px] font-semibold mb-1 sm:mb-4 transition-colors">
            ← All Services
          </Link>
          <p className="hero-eyebrow">Google Ads Management</p>
          <h1 className="text-[clamp(36px,6vw,76px)] font-normal text-white leading-[0.95] tracking-[0.01em] max-w-2xl" style={{ fontFamily: 'var(--font-bebas)' }}>
            Every Dollar.<br />Tracked. Optimized.<br /><span className="text-gradient-accent">Scaled.</span>
          </h1>
          <p className="text-white/80 text-[15px] sm:text-[16px] leading-relaxed max-w-lg mt-3 sm:mt-5 mb-4 sm:mb-8">
            We build and manage Google campaigns with one focus: ROI. No vanity metrics, no mystery spend. Just more leads at a cost you can scale.
          </p>
          <div className={immersive.serviceActions}>
            <Link href="/contact?service=google-ads#contact-form" className="inline-flex items-center gap-2 bg-accent hover:bg-accent2 text-white font-bold text-[14px] px-7 py-3.5 rounded-lg transition-all hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(26,110,255,0.4)]">
              Get A Free Audit ↗
            </Link>
            <Link href="/work" className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-bold text-[14px] px-7 py-3.5 rounded-lg border border-white/30 transition-all">
              See Our Work ↗
            </Link>
          </div>

          </div>
          <div className={immersive.serviceVisual}><ServiceScene variant="ads" /></div>
          <div className={immersive.serviceStats}>
            {[['Yours', 'You Own the Ad Account'], ['Monthly', 'ROI Reporting'], ['Direct', 'Founder Access']].map(([n, l]) => (
              <div key={l} className={immersive.serviceStat}>
                <div className="text-[22px] font-extrabold text-white leading-none">{n}</div>
                <div className="text-[10px] font-semibold tracking-widest uppercase text-white/75 mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-white py-20">
        <div className="container-site">
          <p className="eyebrow">What&apos;s Included</p>
          <h2 className="section-title text-[clamp(26px,3.5vw,40px)] mb-12">
            Full-Service Ads.<br /><span className="text-accent">Nothing Hidden.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {deliverables.map(d => (
              <div key={d.title} className={`border border-[#e5e7eb] rounded-2xl p-7 ${immersive.serviceCard}`}>
                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-accent">{d.icon}</div>
                <h3 className="font-bold text-[15px] text-dark mb-2">{d.title}</h3>
                <p className="text-[13px] text-muted leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#f8f9fc] border-y border-[#e5e7eb] py-20">
        <div className="container-site">
          <p className="eyebrow">Our Process</p>
          <h2 className="section-title text-[clamp(26px,3.5vw,40px)] mb-12">
            Audit. Build.<br /><span className="text-accent">Optimize. Scale.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map(p => (
              <div key={p.n} className="bg-white border border-[#e5e7eb] rounded-2xl p-6 hover:border-accent/30 hover:shadow-lg transition-all">
                <div aria-hidden="true" data-step={p.n} className="step-numeral" />
                <h3 className="font-bold text-[15px] text-dark mb-2">{p.title}</h3>
                <p className="text-[13px] text-muted leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Further reading */}
      <section className="bg-white py-14">
        <div className="container-site max-w-3xl">
          <p className="eyebrow">Further Reading</p>
          <Link href="/blog/why-google-ads-arent-converting" className="group block rounded-2xl border border-[#e5e7eb] p-6 hover:border-accent/30 hover:shadow-lg transition-all">
            <h2 className="font-bold text-[18px] text-dark group-hover:text-accent transition-colors">Why Your Google Ads Aren&apos;t Converting →</h2>
            <p className="text-[14px] text-muted leading-relaxed mt-2">The most common reasons ad spend turns into clicks but not calls, and how to fix each one.</p>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent py-16">
        <div className="container-site text-center">
          <h2 className="text-[28px] font-bold text-white mb-3" style={{ fontFamily: 'var(--font-bebas)' }}>
            Stop burning ad spend. Start scaling.
          </h2>
          <p className="text-white text-[15px] mb-8 max-w-md mx-auto">
            Get a free audit of your current campaigns — or let us build from scratch.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-accent font-bold text-[14px] px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors">
            Book a Free Audit Call →
          </Link>
        </div>
      </section>
    </main>
  );
}
