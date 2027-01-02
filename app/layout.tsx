import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import MobileBar from '@/components/MobileBar';
import DeferredWidgets from '@/components/DeferredWidgets';

export const viewport: Viewport = {
  themeColor: '#1a6eff',
  width: 'device-width',
  initialScale: 1,
};

// Fonts are self-hosted (OFL, from Fontsource) so builds never depend on
// reaching Google Fonts, which intermittently failed CI.
const bebas = localFont({
  src: './fonts/BebasNeue-latin-400.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-bebas',
});

const dmSans = localFont({
  src: './fonts/DMSans-latin-variable.woff2',
  weight: '100 1000',
  display: 'swap',
  variable: '--font-dm',
});

const BASE = 'https://www.nxtlevelbuilds.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: 'NXT Level Builds — Web Design & Digital Marketing Agency | Daytona Beach, FL',
    template: '%s | NXT Level Builds',
  },
  description: 'Daytona Beach digital agency specializing in custom web design, Google Ads, local SEO, and AI automation. We help local businesses get more leads and scale faster.',
  keywords: ['web design Daytona Beach', 'Google Ads Daytona Beach', 'SEO Daytona Beach', 'AI automation Florida', 'digital marketing Daytona Beach', 'website design Volusia County'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'NXT Level Builds',
    title: 'NXT Level Builds — Web Design & Digital Marketing Agency | Daytona Beach, FL',
    description: 'Custom websites, Google Ads, SEO, and AI automation for Daytona Beach businesses. Built around your business.',
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NXT Level Builds — Web Design & Digital Marketing | Daytona Beach',
    description: 'Custom websites, Google Ads, SEO, and AI automation for Daytona Beach businesses.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const schemaGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://www.nxtlevelbuilds.com/#business',
      name: 'NXT Level Builds',
      description: 'Daytona Beach digital agency specializing in custom web design, Google Ads, local SEO, and AI automation.',
      url: 'https://www.nxtlevelbuilds.com',
      telephone: '+13863164008',
      email: 'hello@nxtlevelbuilds.com',
      image: 'https://www.nxtlevelbuilds.com/opengraph-image',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Daytona Beach',
        addressRegion: 'FL',
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 29.2108,
        longitude: -81.0228,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      areaServed: [
        { '@type': 'City', name: 'Daytona Beach' },
        { '@type': 'City', name: 'Port Orange' },
        { '@type': 'City', name: 'Ormond Beach' },
        { '@type': 'City', name: 'New Smyrna Beach' },
        { '@type': 'City', name: 'DeLand' },
        { '@type': 'City', name: 'Deltona' },
        { '@type': 'City', name: 'Edgewater' },
        { '@type': 'City', name: 'DeBary' },
        { '@type': 'City', name: 'Orange City' },
        { '@type': 'City', name: 'South Daytona' },
        { '@type': 'City', name: 'Holly Hill' },
        { '@type': 'City', name: 'Palm Coast' },
        { '@type': 'State', name: 'Florida' },
      ],
      serviceType: ['Web Design', 'Web Application Development', 'Custom Software Development', 'Google Ads Management', 'Search Engine Optimization', 'AI Automation'],
      priceRange: '$$',
      founder: { '@type': 'Person', name: 'Cory Brenner' },
      sameAs: [
        'https://www.facebook.com/nxtlevelbuilds',
        'https://www.linkedin.com/company/nxtlevelbuilds',
        'https://www.instagram.com/nxtlevelbuilds',
      ],
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.nxtlevelbuilds.com/#org',
      name: 'NXT Level Builds',
      url: 'https://www.nxtlevelbuilds.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.nxtlevelbuilds.com/opengraph-image',
      },
      founder: { '@type': 'Person', name: 'Cory Brenner' },
      sameAs: [
        'https://www.facebook.com/nxtlevelbuilds',
        'https://www.linkedin.com/company/nxtlevelbuilds',
        'https://www.instagram.com/nxtlevelbuilds',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+13863164008',
        contactType: 'customer service',
        areaServed: 'US',
        availableLanguage: 'English',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.nxtlevelbuilds.com/#website',
      url: 'https://www.nxtlevelbuilds.com',
      name: 'NXT Level Builds',
      publisher: { '@id': 'https://www.nxtlevelbuilds.com/#org' },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The homepage intro gate adds a class to <html> before hydration.
    <html lang="en" suppressHydrationWarning className={`${bebas.variable} ${dmSans.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/images/icon-32.png" sizes="32x32" />
        <link rel="icon" type="image/png" href="/images/icon-192.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/images/icon-180.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
      </head>
      <body>
        <Navbar />
        {process.env.NEXT_PUBLIC_NXT_PREVIEW === '1' && (
          <aside aria-label="Website preview notice" className="bg-[#15283c] border-b border-[#43617c] text-[#d8e8f5] text-center text-[12px] px-4 py-2">
            Design preview — forms do not send live inquiries. <a href="https://www.nxtlevelbuilds.com" className="font-semibold underline underline-offset-2">Visit current website</a>.
          </aside>
        )}
        {children}
        <Footer />
        <MobileBar />
        <Analytics />
        <DeferredWidgets />
      </body>
    </html>
  );
}
