import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const discountCalculator: ToolConfig = {
  slug: 'discount-calculator',
  title: 'Discount Calculator',
  description: 'Find the sale price and how much you save from an original price and a discount percentage.',
  category: 'utility',
  tags: ['discount calculator', 'sale price', 'percent off', 'savings', 'discount'],
  addedDate: '2026-06-12',
  keywords: [
    'discount calculator',
    'percent off calculator',
    'sale price calculator',
    'how much do i save',
    'discount percentage calculator',
  ],
  icon: '🏷️',
  faq,
  jsonLdType: 'WebApplication',
};
