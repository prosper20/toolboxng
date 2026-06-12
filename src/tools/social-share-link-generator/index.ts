import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const socialShareLinkGenerator: ToolConfig = {
  slug: 'social-share-link-generator',
  title: 'Social Share Link Generator',
  description: 'Generate share links for WhatsApp, Facebook, X, LinkedIn, Telegram, and email from any URL.',
  category: 'social',
  tags: ['share link', 'social share', 'share button', 'whatsapp share', 'facebook share'],
  addedDate: '2026-06-12',
  keywords: [
    'social share link generator',
    'whatsapp share link',
    'facebook share url',
    'share button link generator',
    'social media share links',
  ],
  icon: '🔗',
  faq,
  jsonLdType: 'WebApplication',
};
