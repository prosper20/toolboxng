import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const textToSlug: ToolConfig = {
  slug: 'text-to-slug',
  title: 'Text to Slug',
  description: 'Turn any title into a clean, URL-friendly slug — lower-case, accent-free, hyphenated.',
  category: 'developer',
  tags: ['slug', 'slugify', 'url slug', 'permalink', 'seo'],
  addedDate: '2026-06-12',
  keywords: [
    'text to slug',
    'slug generator',
    'url slug generator',
    'slugify text',
    'permalink generator',
  ],
  icon: '🔗',
  faq,
  jsonLdType: 'WebApplication',
};
