import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import type { ComponentType } from 'react';
import { AdSlot } from '@/components/ads/AdSlot';
import { Container } from '@/components/layout/Container';
import { ToolLayout } from '@/components/tools/ToolLayout';
import { ToolSEOContent } from '@/components/tools/ToolSEOContent';
import { SeoContent as AgeCalculatorSeo } from '@/tools/age-calculator/seo';
import { SeoContent as Base64Seo } from '@/tools/base64-encode-decode/seo';
import { SeoContent as BmiSeo } from '@/tools/bmi-calculator/seo';
import { SeoContent as CaseConverterSeo } from '@/tools/case-converter/seo';
import { SeoContent as ClickToCallSeo } from '@/tools/click-to-call-link-generator/seo';
import { SeoContent as CropImageSeo } from '@/tools/crop-image/seo';
import { SeoContent as DiscountSeo } from '@/tools/discount-calculator/seo';
import { SeoContent as FancyTextSeo } from '@/tools/fancy-text-generator/seo';
import { SeoContent as HashGeneratorSeo } from '@/tools/hash-generator/seo';
import { SeoContent as HexToRgbSeo } from '@/tools/hex-to-rgb-converter/seo';
import { SeoContent as ImageCompressorSeo } from '@/tools/image-compressor/seo';
import { SeoContent as ImageConverterSeo } from '@/tools/image-converter/seo';
import { SeoContent as ImageResizerSeo } from '@/tools/image-resizer/seo';
import { SeoContent as ImageToPdfSeo } from '@/tools/image-to-pdf/seo';
import { SeoContent as JsonFormatterSeo } from '@/tools/json-formatter/seo';
import { SeoContent as LoanSeo } from '@/tools/loan-calculator/seo';
import { SeoContent as LoremIpsumSeo } from '@/tools/lorem-ipsum-generator/seo';
import { SeoContent as MergePdfSeo } from '@/tools/merge-pdf/seo';
import { SeoContent as NairaToWordsSeo } from '@/tools/naira-to-words/seo';
import { SeoContent as NigerianPhoneSeo } from '@/tools/nigerian-phone-number-formatter/seo';
import { SeoContent as OnlineNotepadSeo } from '@/tools/online-notepad/seo';
import { SeoContent as OnlineTimerSeo } from '@/tools/online-timer/seo';
import { SeoContent as PasswordSeo } from '@/tools/password-generator/seo';
import { SeoContent as PercentageCalculatorSeo } from '@/tools/percentage-calculator/seo';
import { SeoContent as PomodoroSeo } from '@/tools/pomodoro-timer/seo';
import { SeoContent as QrCodeSeo } from '@/tools/qr-code-generator/seo';
import { SeoContent as SocialShareSeo } from '@/tools/social-share-link-generator/seo';
import { SeoContent as TextToSlugSeo } from '@/tools/text-to-slug/seo';
import { SeoContent as UnixTimestampSeo } from '@/tools/unix-timestamp-converter/seo';
import { SeoContent as UrlEncoderSeo } from '@/tools/url-encoder-decoder/seo';
import { SeoContent as UtmSeo } from '@/tools/utm-link-builder/seo';
import { SeoContent as UuidSeo } from '@/tools/uuid-generator/seo';
import { SeoContent as VatCalculatorSeo } from '@/tools/vat-calculator/seo';
import { SeoContent as VcardQrSeo } from '@/tools/vcard-qr-code-generator/seo';
import { SeoContent as WhatsAppSeo } from '@/tools/whatsapp-link-generator/seo';
import { SeoContent as WhatsAppQrSeo } from '@/tools/whatsapp-qr-code-generator/seo';
import { SeoContent as WordCounterSeo } from '@/tools/word-counter/seo';
import { SeoContent as YoutubeThumbnailSeo } from '@/tools/youtube-thumbnail-downloader/seo';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildSoftwareApplicationJsonLd,
  buildToolMetadata,
} from '@/utils/seo';
import { CATEGORIES } from '@/utils/tools/categories';
import { getToolBySlug } from '@/utils/tools/lookup';
import { ALL_TOOLS } from '@/utils/tools/registry';
import { getSiteUrl } from '@/utils/site';

/**
 * Map of slug → interactive component. ADD ONE LINE PER NEW TOOL.
 * Using `next/dynamic` here gives each tool its own client bundle and keeps
 * unused tools out of the homepage bundle.
 */
const toolComponents: Record<string, ComponentType> = {
  'whatsapp-link-generator': dynamic(() =>
    import('@/tools/whatsapp-link-generator/Tool').then((m) => m.WhatsAppLinkGenerator),
  ),
  'whatsapp-qr-code-generator': dynamic(() =>
    import('@/tools/whatsapp-qr-code-generator/Tool').then((m) => m.WhatsAppQrCodeGenerator),
  ),
  'qr-code-generator': dynamic(() => import('@/tools/qr-code-generator/Tool').then((m) => m.QrCodeGenerator)),
  'click-to-call-link-generator': dynamic(() =>
    import('@/tools/click-to-call-link-generator/Tool').then((m) => m.ClickToCallLinkGenerator),
  ),
  'word-counter': dynamic(() => import('@/tools/word-counter/Tool').then((m) => m.WordCounter)),
  'case-converter': dynamic(() => import('@/tools/case-converter/Tool').then((m) => m.CaseConverter)),
  'age-calculator': dynamic(() => import('@/tools/age-calculator/Tool').then((m) => m.AgeCalculator)),
  'percentage-calculator': dynamic(() =>
    import('@/tools/percentage-calculator/Tool').then((m) => m.PercentageCalculator),
  ),
  'vat-calculator': dynamic(() => import('@/tools/vat-calculator/Tool').then((m) => m.VatCalculator)),
  'json-formatter': dynamic(() => import('@/tools/json-formatter/Tool').then((m) => m.JsonFormatter)),
  'base64-encode-decode': dynamic(() =>
    import('@/tools/base64-encode-decode/Tool').then((m) => m.Base64EncodeDecode),
  ),
  'url-encoder-decoder': dynamic(() =>
    import('@/tools/url-encoder-decoder/Tool').then((m) => m.UrlEncoderDecoder),
  ),
  'uuid-generator': dynamic(() => import('@/tools/uuid-generator/Tool').then((m) => m.UuidGenerator)),
  'hash-generator': dynamic(() => import('@/tools/hash-generator/Tool').then((m) => m.HashGenerator)),
  'unix-timestamp-converter': dynamic(() =>
    import('@/tools/unix-timestamp-converter/Tool').then((m) => m.UnixTimestampConverter),
  ),
  'password-generator': dynamic(() => import('@/tools/password-generator/Tool').then((m) => m.PasswordGenerator)),
  'loan-calculator': dynamic(() => import('@/tools/loan-calculator/Tool').then((m) => m.LoanCalculator)),
  'nigerian-phone-number-formatter': dynamic(() =>
    import('@/tools/nigerian-phone-number-formatter/Tool').then((m) => m.NigerianPhoneNumberFormatter),
  ),
  'naira-to-words': dynamic(() => import('@/tools/naira-to-words/Tool').then((m) => m.NairaToWords)),
  'vcard-qr-code-generator': dynamic(() =>
    import('@/tools/vcard-qr-code-generator/Tool').then((m) => m.VcardQrCodeGenerator),
  ),
  'utm-link-builder': dynamic(() => import('@/tools/utm-link-builder/Tool').then((m) => m.UtmLinkBuilder)),
  'bmi-calculator': dynamic(() => import('@/tools/bmi-calculator/Tool').then((m) => m.BmiCalculator)),
  'discount-calculator': dynamic(() => import('@/tools/discount-calculator/Tool').then((m) => m.DiscountCalculator)),
  'lorem-ipsum-generator': dynamic(() =>
    import('@/tools/lorem-ipsum-generator/Tool').then((m) => m.LoremIpsumGenerator),
  ),
  'text-to-slug': dynamic(() => import('@/tools/text-to-slug/Tool').then((m) => m.TextToSlug)),
  'hex-to-rgb-converter': dynamic(() => import('@/tools/hex-to-rgb-converter/Tool').then((m) => m.HexToRgbConverter)),
  'image-compressor': dynamic(() => import('@/tools/image-compressor/Tool').then((m) => m.ImageCompressor)),
  'image-resizer': dynamic(() => import('@/tools/image-resizer/Tool').then((m) => m.ImageResizer)),
  'image-converter': dynamic(() => import('@/tools/image-converter/Tool').then((m) => m.ImageConverter)),
  'crop-image': dynamic(() => import('@/tools/crop-image/Tool').then((m) => m.CropImage)),
  'image-to-pdf': dynamic(() => import('@/tools/image-to-pdf/Tool').then((m) => m.ImageToPdf)),
  'merge-pdf': dynamic(() => import('@/tools/merge-pdf/Tool').then((m) => m.MergePdf)),
  'fancy-text-generator': dynamic(() => import('@/tools/fancy-text-generator/Tool').then((m) => m.FancyTextGenerator)),
  'youtube-thumbnail-downloader': dynamic(() =>
    import('@/tools/youtube-thumbnail-downloader/Tool').then((m) => m.YoutubeThumbnailDownloader),
  ),
  'social-share-link-generator': dynamic(() =>
    import('@/tools/social-share-link-generator/Tool').then((m) => m.SocialShareLinkGenerator),
  ),
  'pomodoro-timer': dynamic(() => import('@/tools/pomodoro-timer/Tool').then((m) => m.PomodoroTimer)),
  'online-timer': dynamic(() => import('@/tools/online-timer/Tool').then((m) => m.OnlineTimer)),
  'online-notepad': dynamic(() => import('@/tools/online-notepad/Tool').then((m) => m.OnlineNotepad)),
};

/**
 * Map of slug → long-form SEO body component. Optional. When omitted the
 * tool page renders without the "About this tool" section.
 */
const toolSeoContent: Record<string, ComponentType> = {
  'whatsapp-link-generator': WhatsAppSeo,
  'whatsapp-qr-code-generator': WhatsAppQrSeo,
  'qr-code-generator': QrCodeSeo,
  'click-to-call-link-generator': ClickToCallSeo,
  'word-counter': WordCounterSeo,
  'case-converter': CaseConverterSeo,
  'age-calculator': AgeCalculatorSeo,
  'percentage-calculator': PercentageCalculatorSeo,
  'vat-calculator': VatCalculatorSeo,
  'json-formatter': JsonFormatterSeo,
  'base64-encode-decode': Base64Seo,
  'url-encoder-decoder': UrlEncoderSeo,
  'uuid-generator': UuidSeo,
  'hash-generator': HashGeneratorSeo,
  'unix-timestamp-converter': UnixTimestampSeo,
  'password-generator': PasswordSeo,
  'loan-calculator': LoanSeo,
  'nigerian-phone-number-formatter': NigerianPhoneSeo,
  'naira-to-words': NairaToWordsSeo,
  'vcard-qr-code-generator': VcardQrSeo,
  'utm-link-builder': UtmSeo,
  'bmi-calculator': BmiSeo,
  'discount-calculator': DiscountSeo,
  'lorem-ipsum-generator': LoremIpsumSeo,
  'text-to-slug': TextToSlugSeo,
  'hex-to-rgb-converter': HexToRgbSeo,
  'image-compressor': ImageCompressorSeo,
  'image-resizer': ImageResizerSeo,
  'image-converter': ImageConverterSeo,
  'crop-image': CropImageSeo,
  'image-to-pdf': ImageToPdfSeo,
  'merge-pdf': MergePdfSeo,
  'fancy-text-generator': FancyTextSeo,
  'youtube-thumbnail-downloader': YoutubeThumbnailSeo,
  'social-share-link-generator': SocialShareSeo,
  'pomodoro-timer': PomodoroSeo,
  'online-timer': OnlineTimerSeo,
  'online-notepad': OnlineNotepadSeo,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return {};
  }
  return buildToolMetadata(tool);
}

export default async function ToolPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }
  const ToolComponent = toolComponents[slug];
  if (!ToolComponent) {
    notFound();
  }
  const SeoComponent = toolSeoContent[slug];
  const softwareJsonLd = buildSoftwareApplicationJsonLd(tool);
  const faqJsonLd = buildFaqJsonLd(tool.faq);
  const baseUrl = getSiteUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: `${baseUrl}/` },
    { name: CATEGORIES[tool.category].label, url: `${baseUrl}/category/${tool.category}` },
    { name: tool.title, url: `${baseUrl}/tool/${tool.slug}` },
  ]);

  return (
    <Container className="pt-8">
      <Script id={`view-${slug}`} strategy="afterInteractive">
        {`window.gtag&&gtag('event','tool_viewed',{tool_slug:'${slug}'});window.clarity&&clarity('set','tool_slug','${slug}');`}
      </Script>
      <script
        type="application/ld+json"
        // oxlint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        // oxlint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          // oxlint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
      <div className="lg:grid lg:grid-cols-[160px_minmax(0,1fr)_160px] lg:gap-8 xl:gap-10">
        <aside aria-label="Sidebar advertisement" className="hidden lg:block">
          <div className="sticky top-20">
            <AdSlot slot="tool-rail-left" format="vertical" minHeight={600} />
          </div>
        </aside>
        <div className="min-w-0">
          <ToolLayout
            tool={tool}
            seoContent={
              SeoComponent ? (
                <ToolSEOContent>
                  <SeoComponent />
                </ToolSEOContent>
              ) : undefined
            }
          >
            <ToolComponent />
          </ToolLayout>
        </div>
        <aside aria-label="Sidebar advertisement" className="hidden lg:block">
          <div className="sticky top-20">
            <AdSlot slot="tool-rail-right" format="vertical" minHeight={600} />
          </div>
        </aside>
      </div>
    </Container>
  );
}
