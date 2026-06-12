import { ageCalculator } from '@/tools/age-calculator';
import { caseConverter } from '@/tools/case-converter';
import { clickToCallLinkGenerator } from '@/tools/click-to-call-link-generator';
import { percentageCalculator } from '@/tools/percentage-calculator';
import { qrCodeGenerator } from '@/tools/qr-code-generator';
import { vatCalculator } from '@/tools/vat-calculator';
import { whatsappLinkGenerator } from '@/tools/whatsapp-link-generator';
import { whatsappQrCodeGenerator } from '@/tools/whatsapp-qr-code-generator';
import { wordCounter } from '@/tools/word-counter';
import type { ToolConfig } from './types';

/**
 * Keyed-by-slug tool registry. The key MUST equal the tool's own slug — this
 * is the central place where every tool is enumerated for search, sitemap, OG
 * image generation, related-tool lookups, and homepage sections.
 *
 * To add a new tool:
 *   1. Create `src/tools/<slug>/Tool.tsx` (and optional `seo.tsx`, `faq.ts`)
 *   2. Add the ToolConfig export to `src/tools/<slug>/index.ts`
 *   3. Add the entry below
 *   4. Add a dynamic import line to `toolComponents` in `src/app/tool/[slug]/page.tsx`
 */
export const TOOLS: Record<string, ToolConfig> = {
  [whatsappLinkGenerator.slug]: whatsappLinkGenerator,
  [whatsappQrCodeGenerator.slug]: whatsappQrCodeGenerator,
  [qrCodeGenerator.slug]: qrCodeGenerator,
  [clickToCallLinkGenerator.slug]: clickToCallLinkGenerator,
  [wordCounter.slug]: wordCounter,
  [caseConverter.slug]: caseConverter,
  [ageCalculator.slug]: ageCalculator,
  [percentageCalculator.slug]: percentageCalculator,
  [vatCalculator.slug]: vatCalculator,
};

/**
 * Iterable view of the registry. Use this in sitemap.ts, search filters, etc.
 */
export const ALL_TOOLS: ToolConfig[] = Object.values(TOOLS);
