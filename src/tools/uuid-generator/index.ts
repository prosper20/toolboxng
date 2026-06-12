import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const uuidGenerator: ToolConfig = {
  slug: 'uuid-generator',
  title: 'UUID Generator',
  description: 'Generate random version 4 UUIDs one at a time or in bulk, using secure browser randomness.',
  category: 'developer',
  tags: ['uuid', 'guid', 'uuid generator', 'uuid v4', 'unique id'],
  addedDate: '2026-06-12',
  keywords: [
    'uuid generator',
    'generate uuid',
    'uuid v4 generator',
    'guid generator',
    'random uuid',
  ],
  icon: '🆔',
  faq,
  jsonLdType: 'WebApplication',
};
