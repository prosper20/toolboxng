import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I crop an image online?',
    a: 'Upload your photo, drag a box over the area you want to keep (or pick an aspect-ratio preset), then click Crop and download the result. It all happens in your browser.',
  },
  {
    q: 'Is my image uploaded to a server?',
    a: 'No. The image is loaded and cropped locally with the Canvas API, so it never leaves your device.',
  },
  {
    q: 'Can I crop to a square or 16:9?',
    a: 'Yes. Use the 1:1 preset for a square, or 16:9 for a widescreen crop. The selection is centred automatically and you can still drag to reposition.',
  },
  {
    q: 'Does cropping reduce image quality?',
    a: 'No. The crop is taken from the original full-resolution image, so the kept area stays as sharp as the source.',
  },
  {
    q: 'What formats can I crop?',
    a: 'JPG, PNG, and WebP. PNG and WebP keep their format to preserve transparency; other images are saved as JPG.',
  },
];
