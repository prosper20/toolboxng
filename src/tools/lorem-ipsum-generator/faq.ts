import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is lorem ipsum?',
    a: 'Lorem ipsum is scrambled, meaningless placeholder text based on Latin. Designers use it to fill layouts so they can focus on look and structure before the real copy is written.',
  },
  {
    q: 'Why use placeholder text instead of real words?',
    a: 'Real words draw the eye and invite editing. Lorem ipsum keeps attention on the design — spacing, type, and hierarchy — rather than the content.',
  },
  {
    q: 'Can I generate words, sentences, or paragraphs?',
    a: 'Yes. Pick the type and the amount, and the tool produces exactly that — from a few words up to many paragraphs.',
  },
  {
    q: 'Is the text always the same?',
    a: 'No. Each generation is randomised from the lorem ipsum vocabulary, so you get fresh placeholder text every time.',
  },
  {
    q: 'Is anything sent to a server?',
    a: 'No. The text is generated entirely in your browser.',
  },
];
