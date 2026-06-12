import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const mergePdf: ToolConfig = {
  slug: 'merge-pdf',
  title: 'Merge PDF',
  description: 'Combine multiple PDF files into one in your browser, in any order. Private — nothing uploaded.',
  category: 'media',
  tags: ['merge pdf', 'combine pdf', 'pdf merger', 'join pdf', 'pdf'],
  addedDate: '2026-06-12',
  keywords: [
    'merge pdf',
    'combine pdf',
    'pdf merger',
    'join pdf files',
    'merge pdf online',
  ],
  icon: '📑',
  faq,
  jsonLdType: 'WebApplication',
};
