import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

/**
 * Static metadata for the WhatsApp Link Generator. The interactive component
 * is imported separately in `src/app/tool/[slug]/page.tsx` (see toolComponents
 * map) to keep this module serializable and metadata-only.
 */
export const whatsappLinkGenerator: ToolConfig = {
  slug: 'whatsapp-link-generator',
  title: 'WhatsApp Link Generator',
  description: 'Generate a clickable WhatsApp chat link with an optional prefilled message.',
  category: 'business',
  tags: ['whatsapp', 'link', 'chat', 'wa.me', 'click to chat'],
  addedDate: '2026-06-01',
  featured: true,
  keywords: ['whatsapp link', 'wa.me generator', 'whatsapp click to chat', 'wa link'],
  icon: '💬',
  faq,
  jsonLdType: 'WebApplication',
};
