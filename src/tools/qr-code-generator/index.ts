import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const qrCodeGenerator: ToolConfig = {
  slug: 'qr-code-generator',
  title: 'QR Code Generator',
  description: 'Create a free QR code from any link or text and download it as PNG or SVG. No sign-up.',
  category: 'business',
  tags: ['qr code', 'qr generator', 'barcode', 'qr code maker', 'png', 'svg'],
  addedDate: '2026-06-12',
  featured: true,
  keywords: ['qr code generator', 'free qr code generator', 'qr code maker', 'qr code download png', 'create qr code'],
  icon: '🔳',
  faq,
  jsonLdType: 'WebApplication',
};
