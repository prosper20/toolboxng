import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import type { ComponentType } from 'react';
import { AdSlot } from '@/components/ads/AdSlot';
import { Container } from '@/components/layout/Container';
import { ToolLayout } from '@/components/tools/ToolLayout';
import { ToolSEOContent } from '@/components/tools/ToolSEOContent';
import { SeoContent as WhatsAppSeo } from '@/tools/whatsapp-link-generator/seo';
import { buildFaqJsonLd, buildSoftwareApplicationJsonLd, buildToolMetadata } from '@/utils/seo';
import { getToolBySlug } from '@/utils/tools/lookup';
import { ALL_TOOLS } from '@/utils/tools/registry';

/**
 * Map of slug → interactive component. ADD ONE LINE PER NEW TOOL.
 * Using `next/dynamic` here gives each tool its own client bundle and keeps
 * unused tools out of the homepage bundle.
 */
const toolComponents: Record<string, ComponentType> = {
  'whatsapp-link-generator': dynamic(() =>
    import('@/tools/whatsapp-link-generator/Tool').then((m) => m.WhatsAppLinkGenerator),
  ),
};

/**
 * Map of slug → long-form SEO body component. Optional. When omitted the
 * tool page renders without the "About this tool" section.
 */
const toolSeoContent: Record<string, ComponentType> = {
  'whatsapp-link-generator': WhatsAppSeo,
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
