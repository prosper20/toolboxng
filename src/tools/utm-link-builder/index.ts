import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const utmLinkBuilder: ToolConfig = {
  slug: 'utm-link-builder',
  title: 'UTM Link Builder',
  description: 'Build campaign tracking URLs with correctly-encoded utm_source, utm_medium, and utm_campaign tags.',
  category: 'business',
  tags: ['utm', 'utm builder', 'campaign url', 'tracking link', 'analytics'],
  addedDate: '2026-06-12',
  keywords: [
    'utm link builder',
    'utm builder',
    'campaign url builder',
    'utm parameter generator',
    'utm tag builder',
  ],
  icon: '📈',
  faq,
  jsonLdType: 'WebApplication',
};
