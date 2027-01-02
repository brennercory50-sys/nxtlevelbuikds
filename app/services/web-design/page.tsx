import type { Metadata } from 'next';
import Link from 'next/link';
import { canonical, ogImage } from '@/lib/seo';
import HeroBackdrop from '@/components/HeroBackdrop';
import TradeGuides from '@/components/TradeGuides';
import ServiceScene from '@/components/immersive/ServiceScene';
import HeroPhoto from '@/components/HeroPhoto';
import immersive from '@/components/immersive/immersive.module.css';

export const metadata: Metadata = {
  title: 'Daytona Beach Web Design & Development',
  description: 'Daytona Beach web design and website development for local businesses. Custom, fast, mobile-first sites and online stores, built by one local person.',
  alternates: { canonical: canonical('/services/web-design') },
  openGraph: {
    title: 'Daytona Beach Web Design & Development',
    description: 'Daytona Beach web design and website development for local businesses. Custom, fast, mobile-first sites and online stores, built by one local person.',
    images: [ogImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daytona Beach Web Design & Development',
    description: 'Daytona Beach web design and website development for local businesses. Custom, fast, mobile-first sites and online stores, built by one local person.',
  },
};

const deliverables = [
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, title: 'Custom UI/UX Design', desc: 'Every pixel is intentional — built around your brand and your customer journey, not a template.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>, title: 'Lightning-Fast Performance', desc: 'Built for Core Web Vitals, with a sub-2-second mobile load time as the target on every build.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>, title: 'Mobile-First Build', desc: 'We design for small screens first, then scale up to desktop.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>, title: 'SEO-Ready Structure', desc: 'Clean code, proper schema markup, and semantic HTML that search engines actually reward.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>, title: 'E-Commerce Ready', desc: 'Shopify, WooCommerce, or custom — we build stores that convert browsers into buyers.' },
  { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>, title: 'CMS Integration', desc: 'Update your own content without touching code. Clean admin panel. Full control, no dependency.' },
];

const process = [
  { n: '01', title: 'Discovery Call', desc: 'We learn your business, goals, and customers. No templates — everything starts from your brand and your market.' },
  { n: '02', title: 'Design & Mockup', desc: 'You see the full design before a single line of code is written. We revise until every detail is right.' },
  { n: '03', title: 'Build & Integrate', desc: 'Clean Next.js code. CMS, forms, and third-party tools wired up and thoroughly tested.' },
  { n: '04', title: 'Launch & Support', desc: 'We handle deployment, DNS, and go-live. Then we stay to support, optimize, and improve.' },
];


export default function WebDesign() {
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
          <p className="hero-eyebrow">Web Design &amp; Development</p>
          <h1 className="text-[clamp(36px,6vw,76px)] font-normal text-white leading-[0.95] tracking-[0.01em] max-w-2xl" style={{ fontFamily: 'var(--font-bebas)' }}>
            Daytona Beach<br />Web Design <span className="text-gradient-accent">That Converts.</span>
          </h1>
          <p className="text-white/80 text-[15px] sm:text-[16px] leading-relaxed max-w-lg mt-3 sm:mt-5 mb-3 sm:mb-4">
            Not another pretty template. Every site we build is custom-designed for your brand, engineered for speed, and optimized to turn visitors into leads and revenue.
          </p>
          <p className="text-[13px] sm:text-[14px] text-[#8ec5ff] font-semibold mb-4 sm:mb-8">
            Every project gets a fixed quote after a free call — no surprise invoices
          </p>
          <div className={immersive.serviceActions}>
            <Link href="/contact?service=web-design#contact-form" className="inline-flex items-center gap-2 bg-accent hover:bg-accent2 text-white font-bold text-[14px] px-7 py-3.5 rounded-lg transition-all hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(26,110,255,0.4)]">
              Start Your Project ↗
            </Link>
            <Link href="/work" className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-bold text-[14px] px-7 py-3.5 rounded-lg border border-white/30 transition-all">
              See Our Work ↗
            </Link>
          </div>

          </div>
          <div className={`${immersive.photoScene} ${immersive.serviceVisual}`}>
            <HeroPhoto src="/images/hero-desk-wide.webp" alt="Desk setup with a website open on the monitor" />
            <div className={immersive.photoOverlay}><ServiceScene variant="web" /></div>
          </div>
          <div className={immersive.serviceStats}>
            {[['Custom', 'Design & Build'], ['90+', 'PageSpeed Target'], ['Direct', 'Founder Access']].map(([n, l]) => (
              <div key={l} className={immersive.serviceStat}>
                <div className="text-[22px] font-extrabold text-white leading-none">{n}</div>
                <div className="text-[10px] font-semibold tracking-widest uppercase text-white/70 mt-0.5">{l}</div>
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
            Everything You Need<br /><span className="text-accent">Built Right.</span>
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
          <p className="eyebrow">How It Works</p>
          <h2 className="section-title text-[clamp(26px,3.5vw,40px)] mb-12">
            From Idea To<br /><span className="text-accent">Live In Days.</span>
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

      {/* Local */}
      <section className="bg-white py-20">
        <div className="container-site max-w-3xl">
          <h2 className="section-title text-[clamp(24px,3vw,34px)] mb-5">A Website Designer <span className="text-accent">Based in Daytona Beach.</span></h2>
          <p className="text-[15px] text-muted leading-relaxed mb-4">
            I&apos;m Cory, and I design and build each site myself. You talk to the person doing the work, from the first call through launch and after. If meeting in person helps, I&apos;m local.
          </p>
          <p className="text-[15px] text-muted leading-relaxed mb-4">
            What your site needs depends on who your customers are. A beachside restaurant needs hours, a menu and directions that load instantly for someone standing on A1A. A contractor serving Port Orange and Ormond Beach needs a clear page for each job and an easy way to ask for an estimate. A shop might need{' '}
            <Link href="/blog/ecommerce-website-daytona-beach" className="text-accent font-semibold hover:underline">an online store</Link>, or might only need a good order form.
          </p>
          <p className="text-[15px] text-muted leading-relaxed">
            Already have a website? I&apos;ll tell you if it can be improved instead of replaced. And if we do rebuild it, the pages that bring you visitors today are kept or redirected, so you don&apos;t start over on Google. You can also see{' '}
            <Link href="/services/web-design-for-contractors" className="text-accent font-semibold hover:underline">contractor website design</Link> and{' '}
            <Link href="/services/seo" className="text-accent font-semibold hover:underline">Daytona Beach SEO</Link>.
          </p>
        </div>
      </section>

      <TradeGuides title="Website Guides" slugs={['website-redesign-without-losing-seo', 'ecommerce-website-daytona-beach', 'website-audit-checklist', 'diy-website-vs-hiring-agency', 'web-design-vs-web-development', 'website-losing-customers']} />

      {/* Areas We Serve */}
      <section className="bg-[#f8f9fc] border-y border-[#e5e7eb] py-16">
        <div className="container-site">
          <p className="eyebrow text-center">Service Areas</p>
          <h2 className="section-title text-[clamp(22px,3vw,36px)] text-center mb-10">
            Web Design Across <span className="text-accent">Volusia County</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'Daytona Beach', href: '/services/web-design', sub: 'Main service area' },
              { label: 'All of Volusia County', href: '/services/web-design-volusia-county', sub: 'Full coverage area' },
              { label: 'Port Orange', href: '/services/web-design-port-orange', sub: 'Volusia County' },
              { label: 'Ormond Beach', href: '/services/web-design-ormond-beach', sub: 'Volusia County' },
              { label: 'New Smyrna Beach', href: '/services/web-design-new-smyrna-beach', sub: 'Volusia County' },
              { label: 'DeLand', href: '/services/web-design-deland', sub: 'West Volusia' },
              { label: 'Deltona', href: '/services/web-design-deltona', sub: 'Southwest Volusia' },
              { label: 'Edgewater', href: '/services/web-design-edgewater', sub: 'Southeast Volusia' },
              { label: 'DeBary', href: '/services/web-design-debary', sub: 'West Volusia' },
              { label: 'Orange City', href: '/services/web-design-orange-city', sub: 'West Volusia' },
              { label: 'South Daytona', href: '/services/web-design-south-daytona', sub: 'Volusia County' },
              { label: 'Holly Hill', href: '/services/web-design-holly-hill', sub: 'Volusia County' },
              { label: 'Palm Coast', href: '/services/web-design-palm-coast', sub: 'Flagler County' },
            ].map(city => (
              <Link key={city.href} href={city.href}
                className="bg-white border border-[#e5e7eb] hover:border-accent/40 hover:shadow-md rounded-xl p-5 transition-all group">
                <div className="font-bold text-[14px] text-dark group-hover:text-accent transition-colors">{city.label}</div>
                <div className="text-[12px] text-muted mt-0.5">{city.sub}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent py-16">
        <div className="container-site text-center">
          <h2 className="text-[28px] font-bold text-white mb-3" style={{ fontFamily: 'var(--font-bebas)' }}>
            Ready for a site that actually works?
          </h2>
          <p className="text-white text-[15px] mb-8 max-w-md mx-auto">
            We&apos;ll agree on the scope and timeline before work starts. No cookie-cutter templates.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-accent font-bold text-[14px] px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors">
            Book a Free Strategy Call →
          </Link>
        </div>
      </section>
    </main>
  );
}
