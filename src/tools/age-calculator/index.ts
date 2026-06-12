import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const ageCalculator: ToolConfig = {
  slug: 'age-calculator',
  title: 'Age Calculator',
  description: 'Calculate your exact age in years, months, and days, plus a countdown to your next birthday.',
  category: 'utility',
  tags: ['age calculator', 'age', 'date of birth', 'birthday', 'how old am i'],
  addedDate: '2026-06-12',
  keywords: [
    'age calculator',
    'how old am i',
    'calculate age from date of birth',
    'age in days',
    'date of birth calculator',
  ],
  icon: '🎂',
  faq,
  jsonLdType: 'WebApplication',
};
