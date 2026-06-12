import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const base64EncodeDecode: ToolConfig = {
  slug: 'base64-encode-decode',
  title: 'Base64 Encode & Decode',
  description: 'Encode text to Base64 or decode Base64 to text, with full Unicode support. Runs in your browser.',
  category: 'developer',
  tags: ['base64', 'encode', 'decode', 'base64 encoder', 'base64 decoder'],
  addedDate: '2026-06-12',
  keywords: [
    'base64 encode',
    'base64 decode',
    'base64 encoder decoder',
    'base64 converter',
    'decode base64 online',
  ],
  icon: '🔡',
  faq,
  jsonLdType: 'WebApplication',
};
