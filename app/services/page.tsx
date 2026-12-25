import type { Metadata } from 'next';
import Link from 'next/link';
import { canonical, ogImage } from '@/lib/seo';
import HeroBackdrop from '@/components/HeroBackdrop';
import HeroPhoto from '@/components/HeroPhoto';
import immersive from '@/components/immersive/immersive.module.css';

export const metadata: Metadata = {
  title: 'Web Design, SEO & Google Ads Services',
  description: 'Full-service digital agency in Daytona Beach, FL. Custom websites, Google Ads management, local SEO, and AI automation for local businesses.',
  alternates: { canonical: canonical('/services') },
  openGraph: {
    title: 'Web Design, SEO & Google Ads Services',
    description: 'Full-service digital agency in Daytona Beach, FL. Custom websites, Google Ads management, local SEO, and AI automation for local businesses.',
    images: [ogImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design, Google Ads, SEO & AI Automation | Daytona Beach FL',
    description: 'Full-service digital agency in Daytona Beach, FL. Custom websites, Google Ads, SEO, and AI automation for local businesses.',
  },
};

const services = [
  { n:'01', icon:(<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>), title:'Web Design & Development', href:'/services/web-design',
    desc:'We build custom, fast-loading websites that represent your brand and convert visitors into paying customers. No page builders, no cookie-cutter templates — just clean code and intentional design built around your goals.',
    bullets:['Custom UI/UX Design','Next.js / React Development','Mobile-First Responsive','CMS Integration','Speed & Core Web Vitals','E-Commerce Ready'],
    tags:['Next.js','Custom Design','Shopify','WordPress','CMS'] },
  { n:'02', icon:(<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>), title:'Google Ads Management', href:'/services/google-ads',
    desc:'We build and manage Google Search, Local Services Ads, and Display campaigns with a singular focus on ROI. Every dollar is tracked, every campaign is optimized, and every report is fully transparent.',
    bullets:['Campaign Strategy & Setup','Keyword Research','Local Services Ads (LSA)','Negative Keyword Management','CallRail Integration','Monthly Reporting'],
    tags:['Search Ads','LSA','Display','Remarketing','CallRail'] },
  { n:'03', icon:(<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>), title:'Search Engine Optimization', href:'/services/seo',
    desc:'SEO is a long game and we play it well. We handle everything from technical audits to local map pack strategy to content that ranks — building organic traffic that compounds month over month.',
    bullets:['Technical SEO Audit','Google Business Profile','Local Map Pack Strategy','On-Page Optimization','Content & Blog Strategy','Link Building'],
    tags:['Local SEO','GMB','Schema','Content','Link Building'] },
  { n:'04', icon:(<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>), title:'AI Automation', href:'/services/ai-automation',
    desc:'Stop doing manually what a system can handle. We design and build AI-powered workflows that automate lead follow-up, appointment scheduling, CRM updates, and customer communications.',
    bullets:['Lead Nurture Sequences','AI Chatbots','CRM Automation','Appointment Booking Flows','Review Request Systems','Make / Zapier Workflows'],
    tags:['AI Workflows','Make','Zapier','GoHighLevel','Chatbots'] },
];

export default function Services() {
  return (
    <main>
      {/* Hero with photo background */}
      <section className="relative py-12 sm:py-20 lg:py-24 overflow-hidden">
        <HeroBackdrop />
        <div className="container-site relative z-10 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] gap-x-14 items-center">
          <div>
          <p className="hero-eyebrow">Services</p>
          <h1 className="text-[clamp(40px,6vw,76px)] font-normal text-white leading-[0.95] tracking-[0.01em] max-w-2xl" style={{ fontFamily: 'var(--font-bebas)' }}>
            Websites, Apps &amp;<br /><span className="text-gradient-accent">Local Marketing.</span>
          </h1>
          <p className="text-white/75 text-[16px] leading-relaxed max-w-lg mt-5">
            Websites, web apps, local SEO, Google Ads, and automation for Daytona Beach and Volusia County businesses — all handled by the person who builds them.
          </p>
          </div>
          <HeroPhoto src="/images/hero-desk-monitor.webp" alt="A website open on a desktop monitor, showing the Daytona Beach pier" />
        </div>
      </section>

      {/* Each service has a numbered, dimensional entry point. */}
      <section className={immersive.catalogSection} aria-labelledby="service-catalog-title">
        <div className="container-site">
          <p className={immersive.kicker}>NXT / CAPABILITIES</p>
          <h2 id="service-catalog-title" className={immersive.sceneHeading}>Four ways to <span>move forward.</span></h2>
          <div className={immersive.catalogGrid}>
          {services.map(s => (
            <article key={s.n} className={immersive.catalogCard}>
              <div className={immersive.catalogTop}>
                <span className={immersive.catalogIcon} aria-hidden="true">{s.icon}</span>
                <span className={immersive.catalogIndex} aria-hidden="true">{s.n} / 04</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className={immersive.catalogList}>
                {s.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
              <div className={immersive.catalogTags}>{s.tags.map(t => <span key={t}>{t}</span>)}</div>
              <Link href={s.href} className={immersive.catalogLink} aria-label={'Explore '+s.title}>Explore service <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-16 ${immersive.finalCta}`}>
        <div className="container-site text-center">
          <h2 className="text-[28px] font-bold text-white mb-3" style={{ fontFamily: 'var(--font-bebas)' }}>
            Ready to get started?
          </h2>
          <p className="text-white text-[15px] mb-8 max-w-md mx-auto">
            Let's talk about your goals and build a custom plan that drives real results.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-accent font-bold text-[14px] px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors">
            Book a Free Strategy Call →
          </Link>
        </div>
      </section>
    </main>
  );
}
