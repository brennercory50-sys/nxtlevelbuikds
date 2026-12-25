import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { canonical, ogImage } from '@/lib/seo';
import { CaseStudyCard } from '@/components/case-studies';
import { projects } from '@/app/work/projects';
import Reviews from '@/components/Reviews';
import { cityLinks } from '@/lib/cities';

export const metadata: Metadata = {
  title: { absolute: 'NXT Level Builds | Web Design & SEO in Daytona Beach, FL' },
  description: 'Custom web design, local SEO, Google Ads and AI automation in Daytona Beach, FL. Fast websites built to get local businesses found and the phone ringing.',
  alternates: { canonical: canonical('') },
  openGraph: {
    title: 'NXT Level Builds | Web Design & SEO in Daytona Beach, FL',
    description: 'Custom websites, Google Ads, SEO, and AI automation for Daytona Beach businesses. Built around your business.',
    images: [ogImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NXT Level Builds — Web Design & Digital Marketing | Daytona Beach',
    description: 'Custom websites, Google Ads, SEO, and AI automation for Daytona Beach businesses.',
  },
};

const services = [
  { number: '01', title: 'Web design & development', desc: 'Custom websites, landing pages and web apps that make your business look established and make it easy to get in touch.', href: '/services/web-design', tag: 'BUILD' },
  { number: '02', title: 'Local SEO', desc: 'Get your business in front of people searching for the services you offer in Daytona Beach and beyond.', href: '/services/seo', tag: 'DISCOVER' },
  { number: '03', title: 'Google Ads', desc: 'Put your services in front of high-intent customers with campaigns and landing pages designed around enquiries.', href: '/services/google-ads', tag: 'ACQUIRE' },
  { number: '04', title: 'AI automation', desc: 'Connect lead management, follow-ups and repetitive work into systems that give you time back.', href: '/services/ai-automation', tag: 'SCALE' },
];

export default function Home() {
  const [detailing, screening] = projects;
  return (
    <main>
      {/* NXT / BLACKLINE: local photography and real project imagery, no blocking intro or autoplay. */}
      <section className="relative isolate overflow-hidden bg-[#080b11] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image fill src="/images/hero-daytona-v2.webp" alt="" className="object-cover object-[center_25%] opacity-[0.16]" sizes="100vw" quality={65} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080b11] via-[#080b11]/90 to-[#080b11]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080b11] via-transparent to-[#080b11]/55" />
        </div>
        <div className="container-site !px-5 sm:!px-8 lg:!px-12">
          <div className="flex items-center justify-between gap-3 border-b border-white/15 py-4 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-300 sm:text-xs">
            <span>Independent digital studio</span><span className="text-[#91bfff]">Daytona Beach / FL</span>
          </div>
          <div className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-20">
            <div className="min-w-0">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#91bfff]">Web design / SEO / Ads / AI</p>
              <h1 className="mb-5 max-w-[11ch] font-normal uppercase leading-[0.9] tracking-[0.01em] text-[clamp(3.5rem,7.5vw,6.6rem)]" style={{ fontFamily: 'var(--font-bebas)' }}>
                Take your business <span className="block text-[#a7caff]">to the NXT level.</span>
              </h1>
              <p className="mb-7 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">Custom websites, local SEO, Google Ads and AI automation for contractors and service businesses across Daytona Beach and Volusia County.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-md bg-[#1664ec] px-6 py-3 font-bold text-white transition-colors hover:bg-[#0047cc] focus-visible:outline-white">Get a Quote <span aria-hidden="true">→</span></Link>
                <Link href="/work" className="inline-flex min-h-[52px] items-center justify-center rounded-md border border-white/30 px-6 py-3 font-bold text-white hover:border-white focus-visible:outline-white">View Our Work</Link>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <Image src="/images/cory.jpg" alt="Cory Brenner" width={44} height={44} className="h-11 w-11 rounded-full border border-white/30 object-cover object-[center_20%]" sizes="44px" />
                <div><strong className="block text-white">Cory Brenner · Founder</strong><a href="tel:+13863164008" className="inline-flex min-h-[44px] items-center text-[#a7caff] hover:underline">Call (386) 316-4008</a></div>
              </div>
            </div>
            <figure className="relative m-0 min-w-0 pb-5">
              <div className="relative aspect-[5/4] sm:aspect-[6/5] [perspective:1100px]">
                <div aria-hidden="true" className="absolute inset-[5%] rounded-full bg-[#1664ec]/20 blur-3xl" />
                <div className="absolute left-0 top-[8%] w-[85%] overflow-hidden rounded-xl border border-[#8998ac] bg-[#151b25] p-1.5 shadow-[0_24px_55px_rgba(0,0,0,0.65)] lg:[transform:rotateY(-9deg)_rotateX(5deg)]">
                  <div className="flex items-center gap-1.5 px-2 py-2 text-[9px] text-slate-300"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#91bfff]" /><span>PROJECT 01 / SCREENING</span></div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-[#10151d]"><Image fill src={screening.image!} alt="Actual Next Level Screening website homepage" sizes="(max-width: 1023px) 80vw, 480px" className="object-cover object-top" /></div>
                </div>
                <div className="absolute bottom-[2%] right-0 w-[32%] overflow-hidden rounded-[1.2rem] border-2 border-[#aab5c4] bg-[#11161f] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.85)] lg:[transform:rotateY(-11deg)_rotateX(4deg)]">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[0.85rem] bg-black"><Image fill src={detailing.image!} alt="Actual Next Level Detailing website homepage" sizes="(max-width: 1023px) 30vw, 180px" className="object-cover object-top" /></div>
                  <div aria-hidden="true" className="mx-auto mt-1 h-0.5 w-1/3 rounded-full bg-slate-400" />
                </div>
              </div>
              <figcaption className="mt-3 flex flex-wrap justify-between gap-2 border-t border-white/15 pt-3 text-xs font-semibold text-slate-300"><span>Selected work / 01–02</span><Link href="/work" className="inline-flex min-h-[44px] items-center text-[#a7caff] hover:underline">Explore actual builds →</Link></figcaption>
            </figure>
          </div>
          <div className="grid grid-cols-1 gap-2 border-t border-white/15 py-5 text-sm text-slate-300 sm:grid-cols-3 sm:gap-4">
            <span>01 / Direct founder access</span><span>02 / Price before work starts</span><span>03 / Designed for real businesses</span>
          </div>
        </div>
      </section>

      {/* SERVICES — four principal offers, with the original service routes. */}
      <section className="bg-[#10151e] py-14 text-white md:py-20">
        <div className="container-site !px-5 sm:!px-8 lg:!px-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#91bfff]">01 / Capabilities</p>
          <div className="mb-9 grid gap-4 lg:grid-cols-2 lg:items-end">
            <h2 className="text-[clamp(2.75rem,6vw,5rem)] font-normal uppercase leading-[0.95]" style={{ fontFamily: 'var(--font-bebas)' }}>Built to look good.<br /><span className="text-[#a7caff]">Engineered to work.</span></h2>
            <p className="max-w-md text-base leading-relaxed text-slate-300">From your first impression to your next customer, each service has a purpose. Start with what your business needs.</p>
          </div>
          <div className="border-t border-white/20">
            {services.map(service => (
              <Link key={service.number} href={service.href} className="group grid min-h-[100px] grid-cols-[2.4rem_1fr_auto] items-center gap-3 border-b border-white/20 py-5 transition-colors hover:bg-white/5 focus-visible:outline-white md:grid-cols-[3rem_1fr_1fr_5rem] md:gap-6">
                <span className="font-mono text-sm text-[#91bfff]">{service.number}</span>
                <div><h3 className="text-xl font-bold leading-tight md:text-2xl">{service.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-300 md:hidden">{service.desc}</p></div>
                <p className="hidden text-sm leading-relaxed text-slate-300 md:block">{service.desc}</p>
                <span className="justify-self-end text-2xl text-[#a7caff]" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-300">Need custom software, integrations or ongoing support? <Link href="/services" className="inline-flex min-h-[44px] items-center font-bold text-[#a7caff] hover:underline">Explore all services →</Link></p>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="bg-[#f5f6f8] border-y border-[#e5e7eb] py-16 md:py-20">
        <div className="container-site">
          <p className="eyebrow text-center">Recent Work</p>
          <h2 className="section-title text-[clamp(26px,3.5vw,40px)] text-center mb-3">
            Real Businesses. <span className="text-accent">Real Builds.</span>
          </h2>
          <p className="text-muted text-[14px] text-center mb-10 max-w-lg mx-auto">
            Selected projects, including a founder-owned business. Explore the actual work and the decisions behind each build.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {projects.slice(0, 2).map(p => (
              <CaseStudyCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/work" className="inline-flex items-center min-h-[44px] text-[14px] font-semibold text-accent hover:underline">See all work →</Link>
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
      <section className="bg-accent py-16">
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
