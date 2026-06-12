import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const whatsappQrCodeGenerator: ToolConfig = {
  slug: 'whatsapp-qr-code-generator',
  title: 'WhatsApp QR Code Generator',
  description: 'Create a scannable QR code that opens a WhatsApp chat with you. Download as PNG or SVG.',
  category: 'business',
  tags: ['whatsapp', 'qr code', 'wa.me', 'whatsapp qr', 'click to chat'],
  addedDate: '2026-06-12',
  featured: true,
  keywords: [
    'whatsapp qr code generator',
    'qr code for whatsapp',
    'whatsapp business qr code',
    'wa.me qr code',
    'whatsapp chat qr',
  ],
  icon: '📱',
  faq,
  jsonLdType: 'WebApplication',
};
