import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I write a Naira amount in words on a cheque?',
    a: 'Spell out the naira, then the kobo, and end with "only" — for example "Fifty thousand naira only" or "Twelve thousand five hundred naira and fifty kobo only". This tool generates exactly that.',
  },
  {
    q: 'Does it handle kobo?',
    a: 'Yes. Add up to two decimal places (e.g. 5000.75) and the kobo is spelled out separately as "and seventy-five kobo".',
  },
  {
    q: 'Why does it end with "only"?',
    a: 'On cheques and invoices, "only" is written after the amount in words to show the figure is complete and prevent anything being added after it.',
  },
  {
    q: 'What is the largest amount it supports?',
    a: 'Amounts up to the hundreds of trillions of naira, which comfortably covers cheques, invoices, and contracts.',
  },
  {
    q: 'Is my amount sent anywhere?',
    a: 'No. The conversion happens entirely in your browser.',
  },
];
