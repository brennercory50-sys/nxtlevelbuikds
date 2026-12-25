/** @type {import('next').NextConfig} */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://*.facebook.com https://*.google.com",
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://www.googletagmanager.com https://*.facebook.com https://*.google.com",
  "frame-src 'self' https://www.google.com",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join('; ');

const isLiveWebsite = () => process.env.RAILWAY_ENVIRONMENT_NAME === 'production' && process.env.RAILWAY_GIT_BRANCH === 'master';

const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async rewrites() {
    // Keep coaster traffic on our branded domain, served by the isolated Railway service.
    // Local and audit builds must never proxy requests to the live AI service.
    if (!isLiveWebsite()) return [];
    const coasterOrigin = 'https://nxt-growth-v19-production.up.railway.app';
    return [
      { source: '/coaster', destination: coasterOrigin + '/coaster' },
      { source: '/api/analyze', destination: coasterOrigin + '/api/analyze' },
      { source: '/coaster/assets/:path*', destination: coasterOrigin + '/coaster/assets/:path*' },
    ];
  },
  async redirects() {
    // Retired placeholder case studies; may still be indexed or linked.
    return [
      'millers-screen-pool',
      'elevate-developments',
      'ironclad-build',
      'summit-exteriors',
      'premier-solutions',
      'peak-performance',
    ].map(slug => ({ source: `/work/${slug}`, destination: '/work', permanent: true }));
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          ...(!isLiveWebsite() ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
          { key: 'Content-Security-Policy', value: csp },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/videos/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
