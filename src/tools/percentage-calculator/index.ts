import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const percentageCalculator: ToolConfig = {
  slug: 'percentage-calculator',
  title: 'Percentage Calculator',
  description: 'Work out X% of a number, what percent one number is of another, and percentage change.',
  category: 'utility',
  tags: ['percentage calculator', 'percent', 'percentage', 'percentage change', 'math'],
  addedDate: '2026-06-12',
  keywords: [
    'percentage calculator',
    'percent of a number',
    'percentage increase calculator',
    'what percent is',
    'percentage change',
  ],
  icon: '％',
  faq,
  jsonLdType: 'WebApplication',
};
