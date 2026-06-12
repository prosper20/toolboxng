import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const imageConverter: ToolConfig = {
  slug: 'image-converter',
  title: 'Image Converter',
  description: 'Convert images between PNG, JPG, and WebP in your browser. Private — nothing is uploaded.',
  category: 'media',
  tags: ['image converter', 'png to jpg', 'jpg to png', 'webp', 'convert image'],
  addedDate: '2026-06-12',
  keywords: [
    'image converter',
    'png to jpg',
    'jpg to png',
    'webp to png',
    'convert image online',
  ],
  icon: '🔄',
  faq,
  jsonLdType: 'WebApplication',
};
