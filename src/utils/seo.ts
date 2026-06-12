import type { Metadata } from 'next';
import type { Category, FaqItem, ToolConfig } from '@/utils/tools/types';
import { SITE, getSiteUrl } from '@/utils/site';

/**
 * Builds full Metadata for a tool page: title, description, OG, Twitter, canonical.
 * Uses the dynamic /tool/[slug]/opengraph-image route by default; tools may
 * override via `tool.ogImage`.
 */
export const buildToolMetadata = (tool: ToolConfig): Metadata => {
  const url = `${getSiteUrl()}/tool/${tool.slug}`;
  const title = `${tool.title} | ${SITE.shortName}`;
  return {
    title,
    description: tool.description,
    keywords: [...(tool.keywords ?? []), ...tool.tags],
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title,
      description: tool.description,
      siteName: SITE.name,
      images: tool.ogImage ? [{ url: tool.ogImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: tool.description,
      site: SITE.twitterHandle,
      images: tool.ogImage ? [tool.ogImage] : undefined,
    },
  };
};

/**
 * Builds SoftwareApplication JSON-LD for a tool. Web-based, free, browser-only.
 */
export const buildSoftwareApplicationJsonLd = (tool: ToolConfig) => {
  const url = `${getSiteUrl()}/tool/${tool.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': tool.jsonLdType ?? 'SoftwareApplication',
    name: tool.title,
    description: tool.description,
    url,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
};

/**
 * Builds full Metadata for a category landing page: title, description, OG,
 * Twitter, canonical.
 */
export const buildCategoryMetadata = (category: Category): Metadata => {
  const url = `${getSiteUrl()}/category/${category.slug}`;
  const title = `${category.label} Tools | ${SITE.shortName}`;
  return {
    title,
    description: category.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title,
      description: category.description,
      siteName: SITE.name,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: category.description,
      site: SITE.twitterHandle,
    },
  };
};

/**
 * Builds BreadcrumbList JSON-LD from an ordered list of crumbs (each with an
 * absolute URL). Eligible for breadcrumb rich results.
 */
export const buildBreadcrumbJsonLd = (crumbs: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: crumb.url,
  })),
});

/**
 * Builds FAQPage JSON-LD. Returns null when there are no FAQ items so callers
 * can skip emitting the script tag entirely.
 */
export const buildFaqJsonLd = (faq: FaqItem[] | undefined) => {
  if (!faq || faq.length === 0) {
    return null;
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
};
