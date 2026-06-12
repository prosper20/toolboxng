import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const clickToCallLinkGenerator: ToolConfig = {
  slug: 'click-to-call-link-generator',
  title: 'Click-to-Call & SMS Link Generator',
  description: 'Build tap-to-call (tel:) and tap-to-text (sms:) links with an optional prefilled message.',
  category: 'business',
  tags: ['click to call', 'tel link', 'sms link', 'call now', 'phone link'],
  addedDate: '2026-06-12',
  keywords: [
    'click to call link',
    'tel link generator',
    'sms link generator',
    'call now button link',
    'tap to call link',
  ],
  icon: '📞',
  faq,
  jsonLdType: 'WebApplication',
};
