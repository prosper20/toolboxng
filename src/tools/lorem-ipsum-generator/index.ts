import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const loremIpsumGenerator: ToolConfig = {
  slug: 'lorem-ipsum-generator',
  title: 'Lorem Ipsum Generator',
  description: 'Generate placeholder lorem ipsum text by paragraphs, sentences, or words for mockups and designs.',
  category: 'developer',
  tags: ['lorem ipsum', 'placeholder text', 'dummy text', 'filler text', 'lipsum'],
  addedDate: '2026-06-12',
  keywords: [
    'lorem ipsum generator',
    'placeholder text generator',
    'dummy text generator',
    'lorem ipsum',
    'filler text',
  ],
  icon: '📝',
  faq,
  jsonLdType: 'WebApplication',
};
