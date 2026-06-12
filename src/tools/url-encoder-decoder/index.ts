import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const urlEncoderDecoder: ToolConfig = {
  slug: 'url-encoder-decoder',
  title: 'URL Encoder & Decoder',
  description: 'Percent-encode text for safe use in URLs, or decode encoded links back to readable text.',
  category: 'developer',
  tags: ['url encode', 'url decode', 'percent encoding', 'urlencode', 'uri'],
  addedDate: '2026-06-12',
  keywords: [
    'url encoder',
    'url decoder',
    'url encode decode',
    'percent encoding',
    'urlencode online',
  ],
  icon: '🔗',
  faq,
  jsonLdType: 'WebApplication',
};
