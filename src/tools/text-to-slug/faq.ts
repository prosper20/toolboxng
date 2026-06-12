import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a URL slug?',
    a: 'A slug is the human-readable part of a URL that names a page, such as "best-tools" in /blog/best-tools. A good slug is short, lower-case, and describes the page.',
  },
  {
    q: 'Should I use hyphens or underscores in a slug?',
    a: 'Hyphens. Search engines treat hyphens as word separators in URLs, while underscores join words together. Hyphens are the SEO-preferred choice.',
  },
  {
    q: 'Does it handle accents and special characters?',
    a: 'Yes. Accents are stripped (café becomes cafe) and any punctuation or symbol is replaced with your chosen separator, leaving only letters and numbers.',
  },
  {
    q: 'Does it update as I type?',
    a: 'Yes. The slug is generated live as you type, so you can tweak the title and watch the result change instantly.',
  },
  {
    q: 'Is my text sent anywhere?',
    a: 'No. The slug is generated entirely in your browser.',
  },
];
