import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/tools/Breadcrumbs';
import { ToolGrid } from '@/components/tools/ToolGrid';
import { buildBreadcrumbJsonLd, buildCategoryMetadata } from '@/utils/seo';
import { ALL_CATEGORIES } from '@/utils/tools/categories';
import { getByCategory } from '@/utils/tools/lookup';
import { getSiteUrl } from '@/utils/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_CATEGORIES.map((category) => ({ slug: category.slug }));
}

const getCategory = (slug: string) => ALL_CATEGORIES.find((category) => category.slug === slug);

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategory(slug);
  if (!category) {
    return {};
  }
  return buildCategoryMetadata(category);
}

export default async function CategoryPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const category = getCategory(slug);
  if (!category) {
    notFound();
  }
  const tools = getByCategory(category.slug);
  const baseUrl = getSiteUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: `${baseUrl}/` },
    { name: category.label, url: `${baseUrl}/category/${category.slug}` },
  ]);

  return (
    <Container className="pt-8 pb-16">
      <script
        type="application/ld+json"
        // oxlint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: category.label }]} />
      <header className="mb-8 mt-6">
        <div className="text-3xl" aria-hidden="true">
          {category.icon}
        </div>
        <h1 className="mt-3 text-[32px] font-semibold tracking-tight text-ink">{category.label} tools</h1>
        <p className="mt-2 text-[15px] text-ink-3">{category.description}</p>
      </header>
      <ToolGrid tools={tools} emptyMessage="No tools in this category yet - check back soon." />
    </Container>
  );
}
