import { ageCalculator } from '@/tools/age-calculator';
import { base64EncodeDecode } from '@/tools/base64-encode-decode';
import { bmiCalculator } from '@/tools/bmi-calculator';
import { caseConverter } from '@/tools/case-converter';
import { clickToCallLinkGenerator } from '@/tools/click-to-call-link-generator';
import { cropImage } from '@/tools/crop-image';
import { discountCalculator } from '@/tools/discount-calculator';
import { fancyTextGenerator } from '@/tools/fancy-text-generator';
import { hashGenerator } from '@/tools/hash-generator';
import { hexToRgbConverter } from '@/tools/hex-to-rgb-converter';
import { imageCompressor } from '@/tools/image-compressor';
import { imageConverter } from '@/tools/image-converter';
import { imageResizer } from '@/tools/image-resizer';
import { imageToPdf } from '@/tools/image-to-pdf';
import { jsonFormatter } from '@/tools/json-formatter';
import { loanCalculator } from '@/tools/loan-calculator';
import { loremIpsumGenerator } from '@/tools/lorem-ipsum-generator';
import { mergePdf } from '@/tools/merge-pdf';
import { nairaToWords } from '@/tools/naira-to-words';
import { nigerianPhoneNumberFormatter } from '@/tools/nigerian-phone-number-formatter';
import { onlineNotepad } from '@/tools/online-notepad';
import { onlineTimer } from '@/tools/online-timer';
import { passwordGenerator } from '@/tools/password-generator';
import { percentageCalculator } from '@/tools/percentage-calculator';
import { pomodoroTimer } from '@/tools/pomodoro-timer';
import { qrCodeGenerator } from '@/tools/qr-code-generator';
import { socialShareLinkGenerator } from '@/tools/social-share-link-generator';
import { textToSlug } from '@/tools/text-to-slug';
import { unixTimestampConverter } from '@/tools/unix-timestamp-converter';
import { urlEncoderDecoder } from '@/tools/url-encoder-decoder';
import { utmLinkBuilder } from '@/tools/utm-link-builder';
import { uuidGenerator } from '@/tools/uuid-generator';
import { vatCalculator } from '@/tools/vat-calculator';
import { vcardQrCodeGenerator } from '@/tools/vcard-qr-code-generator';
import { whatsappLinkGenerator } from '@/tools/whatsapp-link-generator';
import { whatsappQrCodeGenerator } from '@/tools/whatsapp-qr-code-generator';
import { wordCounter } from '@/tools/word-counter';
import { youtubeThumbnailDownloader } from '@/tools/youtube-thumbnail-downloader';
import type { ToolConfig } from './types';

/**
 * Keyed-by-slug tool registry. The key MUST equal the tool's own slug - this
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
  [jsonFormatter.slug]: jsonFormatter,
  [base64EncodeDecode.slug]: base64EncodeDecode,
  [urlEncoderDecoder.slug]: urlEncoderDecoder,
  [uuidGenerator.slug]: uuidGenerator,
  [hashGenerator.slug]: hashGenerator,
  [unixTimestampConverter.slug]: unixTimestampConverter,
  [passwordGenerator.slug]: passwordGenerator,
  [loanCalculator.slug]: loanCalculator,
  [nigerianPhoneNumberFormatter.slug]: nigerianPhoneNumberFormatter,
  [nairaToWords.slug]: nairaToWords,
  [vcardQrCodeGenerator.slug]: vcardQrCodeGenerator,
  [utmLinkBuilder.slug]: utmLinkBuilder,
  [bmiCalculator.slug]: bmiCalculator,
  [discountCalculator.slug]: discountCalculator,
  [loremIpsumGenerator.slug]: loremIpsumGenerator,
  [textToSlug.slug]: textToSlug,
  [hexToRgbConverter.slug]: hexToRgbConverter,
  [imageCompressor.slug]: imageCompressor,
  [imageResizer.slug]: imageResizer,
  [imageConverter.slug]: imageConverter,
  [cropImage.slug]: cropImage,
  [imageToPdf.slug]: imageToPdf,
  [mergePdf.slug]: mergePdf,
  [fancyTextGenerator.slug]: fancyTextGenerator,
  [youtubeThumbnailDownloader.slug]: youtubeThumbnailDownloader,
  [socialShareLinkGenerator.slug]: socialShareLinkGenerator,
  [pomodoroTimer.slug]: pomodoroTimer,
  [onlineTimer.slug]: onlineTimer,
  [onlineNotepad.slug]: onlineNotepad,
};

/**
 * Iterable view of the registry. Use this in sitemap.ts, search filters, etc.
 */
export const ALL_TOOLS: ToolConfig[] = Object.values(TOOLS);
