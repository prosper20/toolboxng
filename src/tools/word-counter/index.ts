import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const wordCounter: ToolConfig = {
  slug: 'word-counter',
  title: 'Word & Character Counter',
  description: 'Count words, characters, sentences, and reading time, with live limits for X, SEO, and more.',
  category: 'utility',
  tags: ['word counter', 'character counter', 'word count', 'character count', 'text'],
  addedDate: '2026-06-12',
  featured: true,
  keywords: [
    'word counter',
    'character counter',
    'word count tool',
    'character count online',
    'count words',
  ],
  icon: '🔢',
  faq,
  jsonLdType: 'WebApplication',
};
