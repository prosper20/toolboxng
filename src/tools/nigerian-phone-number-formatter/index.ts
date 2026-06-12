import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const nigerianPhoneNumberFormatter: ToolConfig = {
  slug: 'nigerian-phone-number-formatter',
  title: 'Nigerian Phone Number Formatter',
  description: 'Convert Nigerian numbers between 0803, +234, and E.164 formats and detect the network.',
  category: 'business',
  tags: ['nigeria', 'phone number', 'formatter', '+234', 'e164'],
  addedDate: '2026-06-12',
  keywords: [
    'nigerian phone number format',
    'convert 0803 to +234',
    'nigeria phone number e164',
    'format nigerian number',
    'nigerian phone validator',
  ],
  icon: '🇳🇬',
  faq,
  jsonLdType: 'WebApplication',
};
