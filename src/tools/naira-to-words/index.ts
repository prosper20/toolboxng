import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const nairaToWords: ToolConfig = {
  slug: 'naira-to-words',
  title: 'Naira Number to Words',
  description: 'Convert a Naira amount to words for cheques and invoices, with kobo and the "only" ending.',
  category: 'business',
  tags: ['naira', 'number to words', 'amount in words', 'cheque', 'invoice'],
  addedDate: '2026-06-12',
  keywords: [
    'naira to words',
    'amount in words naira',
    'number to words naira',
    'cheque amount in words',
    'naira amount in words',
  ],
  icon: '₦',
  faq,
  jsonLdType: 'WebApplication',
};
