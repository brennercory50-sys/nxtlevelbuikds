import type { Metadata } from 'next';
import { canonical, ogImage } from '@/lib/seo';
import Link from 'next/link';
import HeroBackdrop from '@/components/HeroBackdrop';
import TradeGuides from '@/components/TradeGuides';

export const metadata: Metadata = {
  title: 'Contractor Website Design Daytona Beach, FL',
  description: 'Contractor website design in Daytona Beach and across Florida. Fast, mobile-first sites for construction and trade companies, built to turn searches into jobs.',
  alternates: { canonical: canonical('/services/web-design-for-contractors') },
  openGraph: {
    title: 'Contractor Website Design Daytona Beach, FL',
    description: 'Contractor website design in Daytona Beach and across Florida. Fast, mobile-first sites built to turn searches into booked jobs.',
    images: [ogImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contractor Website Design Daytona Beach, FL',
    description: 'Contractor website design in Daytona Beach and across Florida. Fast, mobile-first sites built to turn searches into booked jobs.',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Web Design for Contractors',
  provider: { '@type': 'LocalBusiness', name: 'NXT Level Builds', telephone: '+13863164008' },
  areaServed: { '@type': 'State', name: 'Florida' },
  description: 'Custom web design for contractors and construction companies in Florida.',
  serviceType: 'Web Design',
};

const features = [
  { title: 'Quote Request Forms', desc: 'Capture leads 24/7 with forms optimized for contractor inquiries — project type, location, timeline, and budget.' },
  { title: 'Service Area Pages', desc: 'Rank in every city you work in. We build individual pages targeting each market to maximize your local footprint.' },
  { title: 'Project Gallery', desc: 'Show your work with a clean, mobile-first photo gallery that builds trust before a single conversation.' },
  { title: 'Click-to-Call CTAs', desc: 'Put your phone number front and center. Most contractor leads want to call — make it frictionless.' },
  { title: 'Google Business Integration', desc: 'Sync your GBP with your site for consistent NAP data and improved map pack visibility.' },
  { title: 'Fast Load Speed', desc: 'Under 2 seconds on mobile. Slow contractor sites lose leads to whoever loads faster.' },
];


const faqs = [
  { q: 'What should a contractor website include?', a: 'A page for each main service, the cities you work in, real photos of your jobs, your license and insurance details, reviews, a tap-to-call number and a short estimate form that accepts the basics of the job.' },
  { q: 'Do you work with contractors outside Daytona Beach?', a: 'Yes. I am based in Daytona Beach and focus on Volusia and Flagler counties, but the work happens by phone, email and video, so I can build for contractors anywhere in Florida.' },
  { q: 'Can you redesign my existing contractor website?', a: 'Yes. I start by checking which of your pages already bring in visitors, then keep those addresses or redirect them so you do not lose the search traffic you have.' },
  { q: 'How much does a contractor website cost?', a: 'It depends on how many services and cities you need covered and whether you need extras like estimating or customer portals. You get a fixed quote after a free call, before any work starts.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function WebDesignForContractors() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="relative py-28 overflow-hidden">
        <HeroBackdrop />
        <div className="container-site relative z-10">
          <Link href="/services/web-design" className="min-h-[44px] inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 text-[12px] font-semibold mb-6 transition-colors">← Web Design</Link>
          <p className="hero-eyebrow">Daytona Beach &amp; Florida Contractors</p>
          <h1 className="text-[clamp(40px,6vw,76px)] font-normal text-white leading-[0.95] tracking-[0.01em] max-w-2xl" style={{ fontFamily: 'var(--font-bebas)' }}>
            Contractor Website Design<br /><span className="text-gradient-accent">That Books Jobs.</span>
          </h1>
          <p className="text-white/55 text-[16px] leading-relaxed max-w-lg mt-5 mb-8">
            Your website is your best sales rep. We build contractor websites that rank on Google, load fast on mobile, and turn visitors into booked jobs — not bounced visitors.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-accent hover:bg-accent2 text-white font-bold text-[14px] px-7 py-3.5 rounded-lg transition-all hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(26,110,255,0.4)]">Get a Free Quote ↗</Link>
            <Link href="/work" className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-bold text-[14px] px-7 py-3.5 rounded-lg border border-white/30 transition-all">See Our Work ↗</Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-site">
          <p className="eyebrow">Built for the Trades</p>
          <h2 className="section-title text-[clamp(26px,3.5vw,40px)] mb-6">
            What Contractor Websites<br /><span className="text-accent">Actually Need to Do.</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-muted text-[14px] leading-relaxed mb-4">
                Most contractor websites fail for the same reasons: they load slow on mobile, they rank for nothing locally, and they make it harder than it should be to request a quote. We fix all three.
              </p>
              <p className="text-muted text-[14px] leading-relaxed mb-8">
                We&apos;ve built websites for screen enclosure contractors, exteriors companies, general contractors, and home builders across Volusia County and Florida. We know the contractor market, the search terms, and what makes a visitor pick up the phone.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-accent hover:bg-accent2 text-white font-bold text-[14px] px-8 py-4 rounded-lg transition-colors">Get a Free Quote →</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map(f => (
                <div key={f.title} className="bg-[#f8f9fc] border border-[#e5e7eb] rounded-2xl p-5">
                  <h3 className="font-bold text-[14px] text-dark mb-2">{f.title}</h3>
                  <p className="text-[13px] text-muted leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      <TradeGuides title="Website Guides for Contractors" slugs={['contractor-website-checklist', 'home-improvement-leads-daytona-beach', 'roofing-website-design', 'electrician-website-design', 'painting-contractor-website-design', 'plumber-website-design']} />

      <section className="bg-white py-20">
        <div className="container-site max-w-3xl">
          <h2 className="section-title text-[clamp(24px,3vw,34px)] mb-5">Construction Website Design in <span className="text-accent">Daytona Beach.</span></h2>
          <p className="text-muted text-[15px] leading-relaxed mb-4">
            Homeowners in Volusia County tend to check a contractor&apos;s website before they call, even when a neighbor recommended them. They want to see that you do the exact job they need, that you work in their city, and that other people were happy with you.
          </p>
          <p className="text-muted text-[15px] leading-relaxed mb-4">
            So a good contractor site is organized around jobs, not slogans. A general contractor might need separate pages for additions, remodels and new construction. A roofer needs repair, replacement and storm damage. Each one should explain the process, show your own photos and make it simple to ask for an estimate.
          </p>
          <p className="text-muted text-[15px] leading-relaxed mb-12">
            I&apos;m based in Daytona Beach and build for contractors across Florida. If you mostly do repairs and recurring service, have a look at{' '}
            <Link href="/services/web-design-for-home-services" className="text-accent font-semibold hover:underline">websites for home service companies</Link>, and for your area see{' '}
            <Link href="/services/web-design-volusia-county" className="text-accent font-semibold hover:underline">web design in Volusia County</Link>.
          </p>
          <h2 className="section-title text-[clamp(22px,3vw,30px)] mb-6">Contractor Website <span className="text-accent">Questions.</span></h2>
          <div className="space-y-4">
            {faqs.map(f => (
              <div key={f.q} className="bg-[#f8f9fc] rounded-2xl border border-[#e5e7eb] p-6">
                <h3 className="font-bold text-[16px] text-dark mb-2">{f.q}</h3>
                <p className="text-muted text-[14px] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent py-16">
        <div className="container-site text-center">
          <h2 className="text-[28px] font-bold text-white mb-3" style={{ fontFamily: 'var(--font-bebas)' }}>Ready to Book More Jobs?</h2>
          <p className="text-white text-[15px] mb-8 max-w-md mx-auto">Free strategy call. We&apos;ll show you what&apos;s possible for your contracting business.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-accent font-bold text-[14px] px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors">Book a Free Strategy Call →</Link>
          <a href="tel:+13863164008" className="min-h-[44px] inline-flex items-center gap-2 text-white hover:text-white text-[14px] font-semibold ml-4 transition-colors">or call (386) 316-4008</a>
        </div>
      </section>
    </main>
  );
}
