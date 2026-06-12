import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const fancyTextGenerator: ToolConfig = {
  slug: 'fancy-text-generator',
  title: 'Fancy Text Generator',
  description: 'Turn plain text into bold, italic, cursive, and bubble Unicode styles to copy and paste anywhere.',
  category: 'social',
  tags: ['fancy text', 'instagram fonts', 'cool text', 'stylish text', 'font generator'],
  addedDate: '2026-06-12',
  featured: true,
  keywords: [
    'fancy text generator',
    'instagram fonts',
    'cool text generator',
    'stylish text generator',
    'font generator copy paste',
  ],
  icon: '✨',
  faq,
  jsonLdType: 'WebApplication',
};
