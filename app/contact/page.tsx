import type { Metadata } from 'next';
import { canonical, ogImage } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';
import HeroBackdrop from '@/components/HeroBackdrop';
export const metadata: Metadata = {
  title: 'Contact | Web Design Agency Daytona Beach FL',
  description: 'Get in touch with NXT Level Builds — Daytona Beach\'s web design and digital marketing agency. Call (386) 316-4008 or send us a message today.',
  alternates: { canonical: canonical('/contact') },
  openGraph: {
    title: 'Contact | Web Design Agency Daytona Beach FL',
    description: 'Get in touch with NXT Level Builds — Daytona Beach\'s web design and digital marketing agency. Call (386) 316-4008 or send us a message today.',
    images: [ogImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Web Design Agency Daytona Beach FL',
    description: 'Get in touch with NXT Level Builds — Daytona Beach web design and digital marketing agency. Call (386) 316-4008.',
  },
};

const serviceChoices: Record<string, string> = {
  'web-design': 'Custom Website', 'seo': 'Local SEO', 'google-ads': 'Google Ads', 'ai-automation': 'AI Automation',
};

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const initialService = typeof service === 'string' && Object.hasOwn(serviceChoices, service) ? serviceChoices[service] : '';
  return (
    <main>
      <section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[calc(100vh-64px)]">
          {/* Left — waterfront photo */}
          <div className="relative flex flex-col justify-center px-5 py-9 sm:p-10 lg:p-16 overflow-hidden">
            <HeroBackdrop />
            <div className="relative z-10">
              <p className="hero-eyebrow">Contact Us</p>
              <h1 className="text-[clamp(36px,4.6vw,64px)] font-normal text-white leading-[0.95] tracking-[0.01em] mb-4" style={{ fontFamily: 'var(--font-bebas)' }}>
                Let&apos;s Build Something<br /><span className="text-gradient-accent">Amazing Together.</span>
              </h1>
              <p className="text-white/75 text-[15px] leading-relaxed mb-5 sm:mb-8 max-w-sm">
                Have a project in mind, or a question about your current site? Tell me what you&apos;re working on and I&apos;ll get back to you personally.
              </p>
              <a href="#contact-form" className="inline-flex items-center min-h-[44px] mb-4 text-[#b9dcff] font-bold lg:hidden">Send a message ↓</a>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-5">
                  {[
                   { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.2a16 16 0 0 0 6.29 6.29l.61-.61a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, label:'Phone', val:'(386) 316-4008', href:'tel:+13863164008' },
                   { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>, label:'Email', val:'hello@nxtlevelbuilds.com', href:'mailto:hello@nxtlevelbuilds.com' },
                   { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>, label:'Location', val:'Daytona Beach, Florida' },
                   { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, label:'Business Hours', val:'Mon – Fri, 9AM – 6PM' },
                  ].map(c => (
                   <div key={c.label} className="flex gap-3 items-center">
                     <div className="w-10 h-10 bg-white/15 backdrop-blur rounded-xl flex items-center justify-center text-white flex-shrink-0">{c.icon}</div>
                     <div>
                       <p className="text-[11px] font-semibold text-white/40 uppercase tracking-wide">{c.label}</p>
                       {c.href ? (
                         <a href={c.href} className="text-[14px] font-semibold text-white hover:text-accent transition-colors">{c.val}</a>
                       ) : (
                         <p className="text-[14px] font-semibold text-white">{c.val}</p>
                       )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-[#f8f9fc] px-4 py-7 sm:p-10 lg:p-16 flex items-center">
            <div id="contact-form" className="w-full max-w-lg mx-auto scroll-mt-20">
              <ContactForm initialService={initialService} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
