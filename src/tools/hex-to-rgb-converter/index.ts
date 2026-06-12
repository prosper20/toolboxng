import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const hexToRgbConverter: ToolConfig = {
  slug: 'hex-to-rgb-converter',
  title: 'HEX to RGB Converter',
  description: 'Convert HEX colours to RGB and HSL, or pick a colour visually. Live swatch and copy.',
  category: 'developer',
  tags: ['hex to rgb', 'color converter', 'rgb', 'hsl', 'hex color'],
  addedDate: '2026-06-12',
  keywords: [
    'hex to rgb',
    'hex to rgb converter',
    'rgb to hex',
    'color converter',
    'hex color code converter',
  ],
  icon: '🎨',
  faq,
  jsonLdType: 'WebApplication',
};
