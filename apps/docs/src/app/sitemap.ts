import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

/** Every public page. Add new routes here so search engines find them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: '/docs', priority: 0.9 },
    { path: '/theme', priority: 0.7 },
  ];
  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    changeFrequency: 'weekly',
    priority,
  }));
}
