import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const passwordGenerator: ToolConfig = {
  slug: 'password-generator',
  title: 'Password Generator',
  description: 'Generate strong, random passwords with adjustable length and character types. Secure and private.',
  category: 'utility',
  tags: ['password generator', 'password', 'random password', 'strong password', 'security'],
  addedDate: '2026-06-12',
  featured: true,
  keywords: [
    'password generator',
    'strong password generator',
    'random password generator',
    'secure password generator',
    'create password',
  ],
  icon: '🔐',
  faq,
  jsonLdType: 'WebApplication',
};
