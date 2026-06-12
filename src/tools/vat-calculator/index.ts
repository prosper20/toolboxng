import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const vatCalculator: ToolConfig = {
  slug: 'vat-calculator',
  title: 'VAT Calculator',
  description: 'Add or remove VAT at any rate. Defaults to Nigeria\'s 7.5%, with net, VAT, and gross totals.',
  category: 'business',
  tags: ['vat calculator', 'vat', 'tax', 'value added tax', 'nigeria vat'],
  addedDate: '2026-06-12',
  keywords: [
    'vat calculator',
    'nigeria vat calculator',
    'add vat',
    'remove vat',
    'calculate vat 7.5%',
  ],
  icon: '🧾',
  faq,
  jsonLdType: 'WebApplication',
};
