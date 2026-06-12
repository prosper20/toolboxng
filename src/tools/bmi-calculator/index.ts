import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const bmiCalculator: ToolConfig = {
  slug: 'bmi-calculator',
  title: 'BMI Calculator',
  description: 'Calculate your Body Mass Index in metric or imperial units and see your weight category.',
  category: 'utility',
  tags: ['bmi calculator', 'bmi', 'body mass index', 'weight', 'health'],
  addedDate: '2026-06-12',
  keywords: [
    'bmi calculator',
    'body mass index calculator',
    'calculate bmi',
    'bmi calculator metric',
    'bmi calculator kg',
  ],
  icon: '⚖️',
  faq,
  jsonLdType: 'WebApplication',
};
