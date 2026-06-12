import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const caseConverter: ToolConfig = {
  slug: 'case-converter',
  title: 'Case Converter',
  description: 'Convert text to UPPERCASE, lowercase, Title Case, camelCase, snake_case, and more in one click.',
  category: 'utility',
  tags: ['case converter', 'uppercase', 'lowercase', 'title case', 'text case'],
  addedDate: '2026-06-12',
  keywords: [
    'case converter',
    'uppercase to lowercase',
    'title case converter',
    'text case converter',
    'change text case',
  ],
  icon: '🔠',
  faq,
  jsonLdType: 'WebApplication',
};
