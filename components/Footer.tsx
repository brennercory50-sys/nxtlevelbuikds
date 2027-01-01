import Link from 'next/link';
import Logo from './Logo';
import styles from './immersive/immersive.module.css';

const services = [
  { label: 'Custom Websites', href: '/services/web-design' },
  { label: 'AI Automations', href: '/services/ai-automation' },
  { label: 'Google Ads', href: '/services/google-ads' },
  { label: 'SEO', href: '/services/seo' },
  { label: 'Web Design for Contractors', href: '/services/web-design-for-contractors' },
  { label: 'Web Design for Home Services', href: '/services/web-design-for-home-services' },
];
const company = [
  { label: 'About', href: '/about' },
  { label: 'Our Work', href: '/work' },
  { label: 'Free Website Audit', href: '/free-website-audit' },
  { label: 'Free SEO Audit', href: '/free-seo-audit' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];
const locations = [
  { label: 'Web Design Daytona Beach', href: '/services/web-design' },
  { label: 'Web Design Volusia County', href: '/services/web-design-volusia-county' },
  { label: 'Web Design Port Orange', href: '/services/web-design-port-orange' },
  { label: 'Web Design Ormond Beach', href: '/services/web-design-ormond-beach' },
  { label: 'Web Design New Smyrna Beach', href: '/services/web-design-new-smyrna-beach' },
  { label: 'Web Design DeLand', href: '/services/web-design-deland' },
  { label: 'Web Design Deltona', href: '/services/web-design-deltona' },
  { label: 'Web Design Edgewater', href: '/services/web-design-edgewater' },
  { label: 'Web Design DeBary', href: '/services/web-design-debary' },
  { label: 'Web Design Orange City', href: '/services/web-design-orange-city' },
  { label: 'Web Design South Daytona', href: '/services/web-design-south-daytona' },
  { label: 'Web Design Holly Hill', href: '/services/web-design-holly-hill' },
  { label: 'Web Design Palm Coast', href: '/services/web-design-palm-coast' },
];

export default function Footer() {
  return (
    <footer className={styles.signatureFooter}>
      <div className="container-site">
        <div className={styles.footerLead}>
          <div><p className={styles.kicker}>DAYTONA BEACH / FLORIDA</p><h2>Built local.<br /><span>Designed for what&apos;s next.</span></h2></div>
          <Link href="/contact" className={styles.footerAction}>Start your project <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <Logo variant="dark" size="sm" />
            <p className="mt-4 text-[13px] leading-relaxed" style={{ color: '#d2e3f2' }}>
              AI Automations, Websites & Systems for businesses ready to scale. Based in Daytona Beach, FL.
            </p>
            <div className="flex gap-3 mt-5">
              {/* Facebook */}
              <a href="https://www.facebook.com/nxtlevelbuilds" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-11 h-11 rounded-lg flex items-center justify-center transition-opacity hover:opacity-100 opacity-60" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <svg width="14" height="14" fill="white" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              {/* LinkedIn */}
              <a href="https://www.linkedin.com/company/nxtlevelbuilds" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-11 h-11 rounded-lg flex items-center justify-center transition-opacity hover:opacity-100 opacity-60" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <svg width="14" height="14" fill="white" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              {/* X / Twitter */}
              <a href="https://x.com/nxtlevelbuilds" target="_blank" rel="noopener noreferrer" aria-label="X" className="w-11 h-11 rounded-lg flex items-center justify-center transition-opacity hover:opacity-100 opacity-60" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <svg width="13" height="13" fill="white" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: '#d2e3f2' }}>Services</h2>
            <ul className="space-y-1">
              {services.map(s => (
                <li key={s.href + s.label}>
                  <Link href={s.href} className={styles.footerLink} style={{ color: '#b4c8da' }}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: '#d2e3f2' }}>Company</h2>
            <ul className="space-y-1">
              {company.map(c => (
                <li key={c.href}>
                  <Link href={c.href} className={styles.footerLink} style={{ color: '#b4c8da' }}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: '#d2e3f2' }}>Locations</h2>
            <ul className="space-y-1">
              {locations.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className={styles.footerLink} style={{ color: '#b4c8da' }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerContact}>
            <h2 className="text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: '#d2e3f2' }}>Contact</h2>
            <ul className="space-y-1 text-[13px]" style={{ color: '#b4c8da' }}>
              <li><a href="mailto:hello@nxtlevelbuilds.com" className={styles.footerLink}>hello@nxtlevelbuilds.com</a></li>
              <li><a href="tel:+13863164008" className={styles.footerLink}>(386) 316-4008</a></li>
              <li>Daytona Beach, FL</li>
            </ul>
            {/* Served by a separate service, so never prefetch it as a page of this app. */}
            <Link href="/coaster" prefetch={false} className={styles.footerLink}>Free business ideas ↗</Link>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-3" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <p className="text-[11px]" style={{ color: '#b4c8da' }}>© {new Date().getFullYear()} NXT Level Builds. All rights reserved. <Link href="/privacy" className="underline underline-offset-2 hover:text-white">Privacy Policy</Link></p>
          <Link href="/contact" className="text-[11px] text-[#5b9bff] hover:underline">Start a project →</Link>
        </div>
      </div>
    </footer>
  );
}
