import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const cropImage: ToolConfig = {
  slug: 'crop-image',
  title: 'Crop Image',
  description: 'Crop a photo by dragging a selection or by aspect ratio, all in your browser. Nothing uploaded.',
  category: 'media',
  tags: ['crop image', 'image cropper', 'crop photo', 'aspect ratio', 'trim'],
  addedDate: '2026-06-12',
  keywords: [
    'crop image',
    'crop image online',
    'image cropper',
    'crop photo',
    'crop picture online',
  ],
  icon: '✂️',
  faq,
  jsonLdType: 'WebApplication',
};
