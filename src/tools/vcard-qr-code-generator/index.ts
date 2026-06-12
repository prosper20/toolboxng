import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const vcardQrCodeGenerator: ToolConfig = {
  slug: 'vcard-qr-code-generator',
  title: 'vCard QR Code Generator',
  description: 'Create a QR code that saves your full contact details to a phone in one tap. PNG or SVG.',
  category: 'business',
  tags: ['vcard', 'qr code', 'contact qr', 'business card qr', 'save contact'],
  addedDate: '2026-06-12',
  keywords: [
    'vcard qr code generator',
    'contact qr code',
    'business card qr code',
    'save contact qr code',
    'qr code for contact details',
  ],
  icon: '👤',
  faq,
  jsonLdType: 'WebApplication',
};
