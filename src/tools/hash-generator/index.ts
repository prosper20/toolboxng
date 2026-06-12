import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const hashGenerator: ToolConfig = {
  slug: 'hash-generator',
  title: 'Hash Generator',
  description: 'Generate SHA-256, SHA-1, SHA-384, and SHA-512 hashes of any text, live in your browser.',
  category: 'developer',
  tags: ['hash', 'sha256', 'sha-256', 'checksum', 'sha512'],
  addedDate: '2026-06-12',
  keywords: [
    'hash generator',
    'sha256 generator',
    'sha-256 hash',
    'online hash calculator',
    'sha512 hash',
  ],
  icon: '#️⃣',
  faq,
  jsonLdType: 'WebApplication',
};
