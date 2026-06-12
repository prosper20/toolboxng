import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I convert PNG to JPG?',
    a: 'Choose your PNG file, select JPG as the target format, and click convert. The JPG downloads instantly — all in your browser.',
  },
  {
    q: 'Are my images uploaded anywhere?',
    a: 'No. Conversion runs entirely in your browser using the Canvas API, so your image never leaves your device.',
  },
  {
    q: 'What happens to transparency when converting PNG to JPG?',
    a: 'JPG does not support transparency, so transparent areas are filled with a solid background. Convert to WebP or keep PNG if you need to preserve transparency.',
  },
  {
    q: 'What is WebP and should I use it?',
    a: 'WebP is a modern format that produces smaller files than JPG or PNG at similar quality. It is great for websites; use JPG or PNG if you need maximum compatibility with older software.',
  },
  {
    q: 'Which formats are supported?',
    a: 'You can load JPG, PNG, and WebP images and convert between all three.',
  },
];
