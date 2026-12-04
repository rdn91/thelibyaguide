import type { MetadataRoute } from 'next';
import { logistics, sights } from '@/lib/utils';

const BASE = 'https://thelibyaguide.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = logistics.lastEditorialReview;
  const routes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/destinations', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/is-libya-safe', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/logistics', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/taste-culture', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/credits', priority: 0.4, changeFrequency: 'monthly' },
  ];
  return [
    ...routes.map((r) => ({
      url: `${BASE}${r.path}`,
      lastModified,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...sights.map((s) => ({
      url: `${BASE}/destinations/${s.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: s.unesco ? 0.85 : 0.75,
    })),
  ];
}
