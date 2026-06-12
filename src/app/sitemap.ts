import type { MetadataRoute } from 'next';
import { ALL_CATEGORIES } from '@/utils/tools/categories';
import { ALL_TOOLS } from '@/utils/tools/registry';
import { getSiteUrl } from '@/utils/site';

/**
 * Sitemap driven entirely by the tool registry. Homepage is priority 1.0;
 * featured tools 0.8; others 0.6. `lastModified` reflects each tool's
 * `addedDate` so search engines pick up new tools immediately.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  for (const category of ALL_CATEGORIES) {
    entries.push({
      url: `${baseUrl}/category/${category.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  for (const tool of ALL_TOOLS) {
    entries.push({
      url: `${baseUrl}/tool/${tool.slug}`,
      lastModified: new Date(tool.addedDate),
      changeFrequency: 'monthly',
      priority: tool.featured ? 0.8 : 0.6,
    });
  }

  return entries;
}
