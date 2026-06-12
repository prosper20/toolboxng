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
import { SeoContent as CaseConverterSeo } from '@/tools/case-converter/seo';
import { SeoContent as ClickToCallSeo } from '@/tools/click-to-call-link-generator/seo';
import { SeoContent as PercentageCalculatorSeo } from '@/tools/percentage-calculator/seo';
import { SeoContent as QrCodeSeo } from '@/tools/qr-code-generator/seo';
import { SeoContent as VatCalculatorSeo } from '@/tools/vat-calculator/seo';
import { SeoContent as WhatsAppSeo } from '@/tools/whatsapp-link-generator/seo';
import { SeoContent as WhatsAppQrSeo } from '@/tools/whatsapp-qr-code-generator/seo';
import { SeoContent as WordCounterSeo } from '@/tools/word-counter/seo';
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
