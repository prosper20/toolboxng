import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const imageCompressor: ToolConfig = {
  slug: 'image-compressor',
  title: 'Image Compressor',
  description: 'Compress JPG, PNG, and WebP images in your browser. Shrink to a target size, fully private.',
  category: 'media',
  tags: ['image compressor', 'compress image', 'compress jpeg', 'reduce image size', 'photo'],
  addedDate: '2026-06-12',
  featured: true,
  keywords: [
    'image compressor',
    'compress image',
    'compress jpeg',
    'reduce image size',
    'compress image to kb',
  ],
  icon: '🗜️',
  faq,
  jsonLdType: 'WebApplication',
};
