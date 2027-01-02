import type { MetadataRoute } from 'next';
import { projects } from '@/app/work/projects';
import { posts } from '@/app/blog/posts';

const base = 'https://www.nxtlevelbuilds.com';

const staticRoutes = [
  { url: base, priority: 1.0, changeFrequency: 'weekly' as const },
  { url: `${base}/services`, priority: 0.9, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design`, priority: 0.9, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-volusia-county`, priority: 0.9, changeFrequency: 'monthly' as const },
  { url: `${base}/services/google-ads`, priority: 0.9, changeFrequency: 'monthly' as const },
  { url: `${base}/services/seo`, priority: 0.9, changeFrequency: 'monthly' as const },
  { url: `${base}/services/ai-automation`, priority: 0.9, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-deland`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-new-smyrna-beach`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-ormond-beach`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-palm-coast`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-deltona`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-edgewater`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-debary`, priority: 0.7, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-orange-city`, priority: 0.7, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-south-daytona`, priority: 0.7, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-holly-hill`, priority: 0.7, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-port-orange`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-for-contractors`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/services/web-design-for-home-services`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/work`, priority: 0.8, changeFrequency: 'monthly' as const },
  { url: `${base}/contact`, priority: 0.8, changeFrequency: 'yearly' as const },
  { url: `${base}/about`, priority: 0.7, changeFrequency: 'monthly' as const },
  { url: `${base}/faq`, priority: 0.6, changeFrequency: 'monthly' as const },
  { url: `${base}/blog`, priority: 0.7, changeFrequency: 'weekly' as const },
  { url: `${base}/privacy`, priority: 0.2, changeFrequency: 'yearly' as const },
  { url: `${base}/free-website-audit`, priority: 0.6, changeFrequency: 'yearly' as const },
  { url: `${base}/coaster`, priority: 0.5, changeFrequency: 'monthly' as const },
  { url: `${base}/free-seo-audit`, priority: 0.6, changeFrequency: 'yearly' as const },
];

// Real content-change dates for pages that were substantially rewritten.
const updated: Record<string, string> = {
  '/services/seo': '2027-01-01',
  '/services/web-design': '2027-01-01',
  '/services/web-design-for-contractors': '2027-01-01',
  '/free-website-audit': '2027-01-01',
};

const workSlugs = projects.map(p => p.slug);

// lastModified is only set where we know the real date (blog posts). Stamping
// every URL with the build date teaches Google to ignore the field entirely.
export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = posts.map(p => p.isoDate).sort().at(-1);

  const blogRoutes = posts.map(p => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: p.isoDate,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  }));

  const workRoutes = workSlugs.map(slug => ({
    url: `${base}/work/${slug}`,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  }));

  return [
    ...staticRoutes.map(r => {
      const lastModified = r.url === `${base}/blog` ? latestPost : updated[r.url.slice(base.length)];
      return lastModified ? { ...r, lastModified } : r;
    }),
    ...blogRoutes,
    ...workRoutes,
  ];
}
