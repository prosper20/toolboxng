import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const imageToPdf: ToolConfig = {
  slug: 'image-to-pdf',
  title: 'Image to PDF',
  description: 'Convert JPG, PNG, or WebP images into a single PDF in your browser. One image per page.',
  category: 'media',
  tags: ['image to pdf', 'jpg to pdf', 'png to pdf', 'pdf', 'convert'],
  addedDate: '2026-06-12',
  keywords: [
    'image to pdf',
    'jpg to pdf',
    'png to pdf',
    'convert image to pdf',
    'photos to pdf',
  ],
  icon: '📄',
  faq,
  jsonLdType: 'WebApplication',
};
