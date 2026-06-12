import type { ToolConfig } from '@/utils/tools/types';
import { AdSlot } from '@/components/ads/AdSlot';
import { Breadcrumbs } from '@/components/tools/Breadcrumbs';
import { FAQSection } from '@/components/tools/FAQSection';
import { RelatedTools } from '@/components/tools/RelatedTools';
import { ToolHeader } from '@/components/tools/ToolHeader';
import { CATEGORIES } from '@/utils/tools/categories';

/**
 * The canonical structure of a tool page. Renders breadcrumbs → header →
 * interactive tool → ad → SEO content (with mid ad) → FAQ → ad → related tools.
 * The interactive tool and the long-form SEO content are passed as children
 * via named props so each tool's page.tsx stays a thin wrapper.
 */
export const ToolLayout = (props: {
  tool: ToolConfig;
  children: React.ReactNode;
  seoContent?: React.ReactNode;
}) => (
  <div className="mb-12">
    <Breadcrumbs
      crumbs={[
        { label: 'Home', href: '/' },
        { label: CATEGORIES[props.tool.category].label, href: `/category/${props.tool.category}` },
        { label: props.tool.title },
      ]}
    />
    <div className="mt-6">
      <ToolHeader tool={props.tool} />
      {props.children}
    </div>

    <div className="mt-10">
      <AdSlot slot="tool-below" />
    </div>

    {props.seoContent ? (
      <>
        {props.seoContent}
        <div className="mt-8">
          <AdSlot slot="seo-mid" />
        </div>
      </>
    ) : null}

    {props.tool.faq ? <FAQSection items={props.tool.faq} /> : null}

    <RelatedTools tool={props.tool} />

    <div className="mt-10">
      <AdSlot slot="above-footer" />
    </div>
  </div>
);
