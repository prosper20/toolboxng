import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'Are my images uploaded to a server?',
    a: 'No. Compression happens entirely in your browser using the Canvas API, so your image never leaves your device.',
  },
  {
    q: 'How do I compress an image to a specific size like 100 KB?',
    a: 'Switch to "Target size (KB)", enter your limit, and the tool picks the highest quality that fits under that size.',
  },
  {
    q: 'Does compressing reduce image quality?',
    a: 'Some quality is traded for size, but at 70–80% quality the difference is usually invisible while the file gets much smaller. Lower the quality for smaller files.',
  },
  {
    q: 'What formats are supported?',
    a: 'JPG, PNG, and WebP can be loaded. The compressed result is saved as a JPEG, which gives the best size reduction for photos. HEIC files should be converted to JPG first.',
  },
  {
    q: 'Is there a file size limit?',
    a: 'There is no fixed limit — it depends on your device\'s memory, since everything is processed locally. Very large images may be slow on low-end phones.',
  },
];
