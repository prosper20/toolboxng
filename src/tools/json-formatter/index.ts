import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const jsonFormatter: ToolConfig = {
  slug: 'json-formatter',
  title: 'JSON Formatter & Validator',
  description: 'Beautify, validate, or minify JSON instantly in your browser. Spot syntax errors fast.',
  category: 'developer',
  tags: ['json', 'json formatter', 'json validator', 'json beautifier', 'minify'],
  addedDate: '2026-06-12',
  featured: true,
  keywords: [
    'json formatter',
    'json validator',
    'json beautifier',
    'format json online',
    'json minify',
  ],
  icon: '{ }',
  faq,
  jsonLdType: 'WebApplication',
};
