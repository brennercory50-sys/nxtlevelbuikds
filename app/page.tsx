import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { canonical, ogImage } from '@/lib/seo';
import { CaseStudyCard } from '@/components/case-studies';
import { projects } from '@/app/work/projects';
import IntroLoader from '@/components/IntroLoader';
import HeroVideo from '@/components/HeroVideo';
import { ChromeHero, IntelligenceSphere, DeviceShowcase } from '@/components/immersive/NxtScenes';
import immersive from '@/components/immersive/immersive.module.css';
import Reviews from '@/components/Reviews';
import { cityLinks } from '@/lib/cities';

export const metadata: Metadata = {
  title: { absolute: 'NXT Level Builds | Web Design & SEO in Daytona Beach, FL' },
  description: 'Custom web design, local SEO, Google Ads and AI automation in Daytona Beach, FL. Fast websites built to get local businesses found and the phone ringing.',
  alternates: { canonical: canonical('') },
  openGraph: {
    title: 'NXT Level Builds | Web Design & SEO in Daytona Beach, FL',
    description: 'Custom websites, Google Ads, SEO, and AI automation for Daytona Beach businesses. Built to convert. Launched in 7 days.',
    images: [ogImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NXT Level Builds — Web Design & Digital Marketing | Daytona Beach',
    description: 'Custom websites, Google Ads, SEO, and AI automation for Daytona Beach businesses.',
  },
};

const services = [
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>), title: 'Custom Websites', desc: 'High-converting, modern websites that represent your brand and turn visitors into customers.', href: '/services/web-design' },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>), title: 'AI Automations', desc: 'Automate follow-ups, lead nurturing, and repetitive tasks with smart AI systems.', href: '/services/ai-automation' },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>), title: 'Systems & Integrations', desc: 'We connect your tech stack and build custom integrations that work together seamlessly.', href: '/services' },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>), title: 'CRM & Lead Management', desc: 'Organized pipeline, automated follow-ups, and real-time insights so you never miss a lead.', href: '/services' },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>), title: 'Landing Pages', desc: 'Conversion-focused landing pages built for ads, offers, and rapid growth.', href: '/services/web-design' },
  { icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>), title: 'Ongoing Support', desc: "I stay on after launch — updates, fixes, and improvements as your business changes.", href: '/contact' },
];

export default function Home() {
  return (
    <main className={immersive.signatureHome}>
      <IntroLoader />
      {/* HERO */}
      <section className={`relative min-h-[85vh] flex flex-col justify-between overflow-hidden bg-[#0d0f14] ${immersive.hero}`}>
        {/* Base layer — static image. Shows while the video loads, if it fails, and for reduced-motion users. */}
        <Image fill src="/images/hero-daytona-v2.webp" alt="Aerial view of the Main Street Pier in Daytona Beach" className="object-cover object-center md:object-[center_15%]" priority quality={75} sizes="100vw" />
        <HeroVideo src="/videos/hero-daytona-v2.mp4" className="absolute inset-0 w-full h-full object-cover object-center md:object-[center_15%] pointer-events-none" />
        <div className={immersive.heroWash} aria-hidden="true" />

        <div className={`container-site relative z-10 flex-1 py-10 md:py-20 ${immersive.heroLayout}`}>
          <div className={immersive.heroCopy}>
          {/* Pill eyebrow */}
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-accent/50 bg-accent/10 backdrop-blur-sm px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
            <span className="text-[11px] md:text-[12px] font-bold tracking-[0.22em] uppercase text-[#5b9bff]">
              Daytona Beach Web Design
            </span>
          </div>

          {/* Display headline — Bebas, already loaded for the other page H1s.
              The owner's chosen line. "Daytona Beach" stays in the eyebrow above,
              the paragraph below and the page title, which carry the local SEO. */}
          <h1
            className="font-normal uppercase text-white max-w-[18ch] mb-5 md:mb-6 text-[clamp(44px,8.5vw,104px)] leading-[0.88] tracking-[0.01em] [text-shadow:0_2px_30px_rgba(0,0,0,0.5)]"
            style={{ fontFamily: 'var(--font-bebas)' }}
          >
            Take your business
            <span className="block bg-gradient-to-r from-[#8ec5ff] via-[#3b8cff] to-[#1a6eff] bg-clip-text text-transparent [text-shadow:none]">
              to the NXT level.
            </span>
          </h1>

          <p className="text-[16px] md:text-[17px] text-white/75 leading-relaxed max-w-xl mb-7">
            Custom websites, local SEO and automation for Daytona Beach and Volusia County businesses. Built by one local guy, live in about a week.
          </p>


          {/* CTAs — phone is a first-class action, not a footnote */}
          <div className={`flex flex-col sm:flex-row gap-3 sm:flex-wrap sm:items-center ${immersive.heroActions}`}>
            <Link href="/contact" className="inline-flex justify-center items-center gap-2.5 bg-accent hover:bg-accent2 text-white font-bold text-[15px] px-8 py-4 rounded-full transition-all hover:-translate-y-0.5 shadow-[0_6px_28px_rgba(26,110,255,0.45)]">
              Get a Quote
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>

            <a href="tel:+13863164008" className="inline-flex justify-center items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold text-[15px] px-8 py-4 rounded-full border border-white/25 transition-all">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Call (386) 316-4008
            </a>

            <Link href="/work" className="inline-flex justify-center items-center gap-2 text-white/80 hover:text-white font-bold text-[15px] px-3 py-4 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/></svg>
              View Our Work
            </Link>
          </div>

          {/* Founder signature — compact; the phone lives in the CTA row above.
              Right padding on mobile keeps it clear of the fixed chat bubble. */}
          <div className={`flex items-center gap-3 mt-6 pr-20 sm:pr-0 ${immersive.founderSignature}`}>
            <Image
              src="/images/cory.jpg"
              alt="Cory Brenner, founder of NXT Level Builds"
              width={44}
              height={44}
              className="w-11 h-11 rounded-full object-cover object-[center_20%] border border-white/25 flex-shrink-0"
              sizes="44px"
            />
            <p className="text-[13px] text-white/65 leading-snug">
              <span className="font-bold text-white">Cory Brenner</span> — I build every site myself.
            </p>
          </div>
          </div>
          <ChromeHero />
        </div>

        {/* Stats bar */}
        <div className={`relative z-10 border-t border-white/10 bg-black/55 backdrop-blur-sm py-5 ${immersive.mobileStats}`}>
          <div className="container-site">
            <div className="grid grid-cols-3 md:flex md:items-center md:gap-0">
              {[
                { icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
                  </svg>
                ), number:'3 Yrs', label:'Building Sites' },
                { icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                ), number:'~7 Days', label:'To Launch' },
                { icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
                  </svg>
                ), number:'90+', label:'PageSpeed Target' },
              ].map((s, i) => (
                <div key={s.label} className={`flex flex-col md:flex-row md:items-center md:gap-3 py-1 text-center md:text-left ${i > 0 ? 'border-l border-white/10 md:ml-10 md:pl-10 pl-2' : ''}`}>
                  <span className="hidden md:block text-[#5b9bff] opacity-80">{s.icon}</span>
                  <div>
                    <div className="text-[20px] md:text-[22px] font-extrabold text-white leading-none">{s.number}</div>
                    <div className="text-[9px] md:text-[11px] text-white/70 mt-0.5 font-medium leading-tight">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white border-b border-[#e5e7eb] py-4">
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a6eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              <span className="text-[13px] font-semibold text-dark">100% Client Retention</span>
            </div>
            <div className="w-px h-4 bg-[#e5e7eb] hidden sm:block" />
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a6eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span className="text-[13px] font-semibold text-dark">Price Before Work Starts</span>
            </div>
            <div className="w-px h-4 bg-[#e5e7eb] hidden sm:block" />
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a6eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <span className="text-[13px] font-semibold text-dark">Daytona Beach, FL</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT I DO — carries the detail the hero signature can't hold */}
      <section className={`py-16 md:py-24 ${immersive.founderSection}`}>
        <div className="container-site">
          <div className={immersive.founderGrid}>
            <div className={immersive.founderPhoto}>
              <Image src="/images/hero-about-cory.webp" alt="Cory Brenner, founder of NXT Level Builds" fill sizes="(min-width: 900px) 380px, 100vw" className={immersive.founderImage} />
            </div>
            <div>
            <p className="eyebrow">Meet the founder</p>
            <h2 className="section-title text-[clamp(32px,5vw,64px)] mb-4 text-white">Cory Brenner.</h2>
            <p className="text-[15px] md:text-[16px] text-[#d0deef] leading-relaxed">
              I&apos;m Cory Brenner, and I build it all myself here in Daytona Beach — websites,
              web apps, and custom software. For three years I&apos;ve worked with trades, salons,
              and bars across Daytona and Port Orange, building the site or the system a business
              actually needs, not whatever fits a template.
            </p>
            <a
              href="tel:+13863164008"
              className="inline-flex items-center gap-2 mt-4 text-[#9dd5ff] font-bold text-[16px] hover:underline"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Direct line: (386) 316-4008
            </a>
            <div className="mt-3"><Link href="/about" className="inline-flex items-center min-h-[44px] text-[#9dd5ff] font-semibold">More about NXT Level Builds →</Link></div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className={`py-20 ${immersive.darkSection}`}>
        <div className="container-site">
          <p className="eyebrow">Services</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
            <h2 className={`section-title text-[clamp(28px,4vw,44px)] ${immersive.lightTitle}`}>What I Build<br />For <span className="text-accent">Local Businesses.</span></h2>
            <p className={`text-[15px] leading-relaxed max-w-sm flex-shrink-0 ${immersive.subtle}`}>Websites, web apps, and the systems behind them — built to get your phone ringing and take busywork off your plate.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {services.map(s => (
              <Link key={s.title} href={s.href} className={`group rounded-2xl p-7 block ${immersive.glassCard}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${immersive.iconTile}`}>{s.icon}</div>
                <h3 className="font-bold text-[16px] text-white mb-2">{s.title}</h3>
                <p className={`text-[14px] leading-relaxed mb-4 ${immersive.subtle}`}>{s.desc}</p>
                <span className="text-[13px] font-semibold text-[#a8d9ff]">Learn More →</span>
              </Link>
            ))}
          </div>
          <div className="bg-accent rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-bold text-white text-[18px]">Not Sure What You Need?</p>
              <p className="text-white text-[14px]">Tell me about your business and I&apos;ll tell you honestly what&apos;s worth building.</p>
            </div>
            <Link href="/contact" className="bg-white text-accent font-bold text-[14px] px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap">Book a Call →</Link>
          </div>
        </div>
      </section>

      <IntelligenceSphere />

      {/* RECENT WORK */}
      <section className={`py-16 md:py-24 ${immersive.portfolioSection}`}>
        <div className="container-site">
          <p className="eyebrow text-center">Recent Work</p>
          <h2 className={`section-title text-[clamp(30px,5vw,58px)] text-center mb-3 ${immersive.lightTitle}`}>
            Real Businesses. <span className="text-accent">Real Builds.</span>
          </h2>
          <p className="text-[#c2d4e9] text-[14px] text-center mb-10 max-w-lg mx-auto">
            A short list on purpose — every project here is real, including one of our own businesses.
          </p>
          <DeviceShowcase projects={projects.slice(0, 2).map(p => ({ slug: p.slug, title: p.title, image: p.image, industry: p.industry }))} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {projects.slice(0, 2).map(p => (
              <CaseStudyCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/work" className="inline-flex items-center min-h-[44px] text-[14px] font-semibold text-[#9dd5ff] hover:underline">See all work →</Link>
          </div>
        </div>
      </section>


      {/* HOW IT WORKS */}
      <section className="bg-white py-16 md:py-20 border-b border-[#e5e7eb]">
        <div className="container-site">
          <p className="eyebrow text-center">How It Works</p>
          <h2 className="section-title text-[clamp(26px,3.5vw,40px)] text-center mb-10">
            From First Call <span className="text-accent">to Launch.</span>
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { n: '01', title: 'Free 30-minute call', desc: 'Tell me about your business. I look at your current site and local competition and tell you honestly what would help.' },
              { n: '02', title: 'Clear plan and price', desc: 'You get a written plan and a fixed price before any work starts, so there are no surprise invoices.' },
              { n: '03', title: 'Build, launch, support', desc: 'I build it, you review it, and it goes live. After launch I handle hosting, updates and fixes.' },
            ].map(s => (
              <li key={s.n} className="bg-[#f8f9fc] border border-[#e5e7eb] rounded-2xl p-7">
                <div aria-hidden="true" data-step={s.n} className="step-numeral" />
                <h3 className="font-bold text-[16px] text-dark mb-2">{s.title}</h3>
                <p className="text-[14px] text-muted leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reviews />

      {/* AREAS SERVED */}
      <section className="bg-[#f8f9fc] py-14 border-b border-[#e5e7eb]">
        <div className="container-site">
          <p className="eyebrow text-center">Areas I Serve</p>
          <h2 className="section-title text-[clamp(22px,3vw,32px)] text-center mb-8">
            Daytona Beach <span className="text-accent">&amp; All of Volusia County.</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[{ label: 'Daytona Beach', href: '/services/web-design' }, ...cityLinks].map(c => (
              <Link key={c.href} href={c.href} className="inline-flex items-center min-h-[44px] bg-white border border-[#e5e7eb] hover:border-accent/40 hover:text-accent rounded-full px-4 text-[13px] font-semibold text-dark transition-colors">
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="bg-white py-14 border-b border-[#e5e7eb]">
        <div className="container-site text-center">
          <p className="eyebrow">Tools We Build With</p>
          <div className="flex items-center justify-center gap-10 flex-wrap mt-6">
            {[
              { name: 'Next.js', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
              { name: 'GoHighLevel', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg> },
              { name: 'Make', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg> },
              { name: 'OpenAI', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg> },
              { name: 'Zapier', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> },
              { name: 'Google Ads', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> },
            ].map(t => (
              <div key={t.name} className="flex items-center gap-2 text-[#6b7280]">
                <span>{t.icon}</span>
                <span className="text-[14px] font-bold tracking-wide">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={`py-16 ${immersive.finalCta}`}>
        <div className="container-site text-center">
          <h2 className="text-[clamp(28px,4vw,40px)] font-normal text-white mb-3" style={{ fontFamily: 'var(--font-bebas)' }}>Ready to Get the Phone Ringing?</h2>
          <p className="text-white text-[15px] mb-8 max-w-md mx-auto">Free 30-minute call, no commitment. You&apos;ll get an honest answer about what&apos;s worth building.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link href="/contact" className="inline-flex items-center justify-center min-h-[48px] bg-white text-accent font-bold text-[14px] px-8 rounded-lg hover:bg-blue-50 transition-colors">Get a Free Quote →</Link>
            <a href="tel:+13863164008" className="inline-flex items-center justify-center min-h-[48px] border border-white/60 text-white font-bold text-[14px] px-8 rounded-lg hover:bg-white/10 transition-colors">Call (386) 316-4008</a>
          </div>
        </div>
      </section>
    </main>
  );
}
