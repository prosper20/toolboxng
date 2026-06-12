import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const unixTimestampConverter: ToolConfig = {
  slug: 'unix-timestamp-converter',
  title: 'Unix Timestamp Converter',
  description: 'Convert a Unix timestamp to a human date (local, UTC, ISO) and back. Seconds or milliseconds.',
  category: 'developer',
  tags: ['unix timestamp', 'epoch', 'timestamp converter', 'epoch converter', 'date'],
  addedDate: '2026-06-12',
  keywords: [
    'unix timestamp converter',
    'epoch converter',
    'timestamp to date',
    'unix time converter',
    'epoch to date',
  ],
  icon: '⏱️',
  faq,
  jsonLdType: 'WebApplication',
};
