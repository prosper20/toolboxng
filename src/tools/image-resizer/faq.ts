import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'Does resizing happen on a server?',
    a: 'No. The image is resized in your browser with the Canvas API and is never uploaded, so it stays completely private.',
  },
  {
    q: 'How do I resize without stretching the image?',
    a: 'Keep "Lock aspect ratio" turned on. When you change the width, the height updates automatically (and vice versa) so the proportions stay correct.',
  },
  {
    q: 'Can I resize to exact dimensions?',
    a: 'Yes. Turn off the aspect-ratio lock and enter the exact width and height you need. Note this may stretch the image if the ratio differs from the original.',
  },
  {
    q: 'What formats can I resize?',
    a: 'JPG, PNG, and WebP. PNG and WebP keep their format to preserve transparency; other formats are saved as JPG.',
  },
  {
    q: 'Will resizing reduce the file size?',
    a: 'Making an image smaller in pixels usually reduces the file size too. For finer control over file size, use the Image Compressor afterwards.',
  },
];
