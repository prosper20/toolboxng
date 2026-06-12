import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const imageResizer: ToolConfig = {
  slug: 'image-resizer',
  title: 'Image Resizer',
  description: 'Resize JPG, PNG, and WebP images by pixels in your browser, with optional aspect-ratio lock.',
  category: 'media',
  tags: ['image resizer', 'resize image', 'resize photo', 'pixels', 'dimensions'],
  addedDate: '2026-06-12',
  keywords: [
    'image resizer',
    'resize image',
    'resize image in pixels',
    'resize photo online',
    'change image dimensions',
  ],
  icon: '📐',
  faq,
  jsonLdType: 'WebApplication',
};
