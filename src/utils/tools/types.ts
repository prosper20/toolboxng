/**
 * Single FAQ entry used both by FAQ rendering and FAQPage JSON-LD output.
 */
export type FaqItem = {
  q: string;
  a: string;
};

/**
 * Stable category identifier. Add new values here and a matching entry in `categories.ts`.
 */
export type CategorySlug =
  | 'business'
  | 'productivity'
  | 'utility'
  | 'social'
  | 'developer'
  | 'media';

/**
 * Display metadata for a tool category.
 */
export type Category = {
  slug: CategorySlug;
  label: string;
  description: string;
  icon: string;
  order: number;
};

/**
 * Static metadata for a single tool. The interactive component itself is mapped
 * separately in `src/app/tool/[slug]/page.tsx` so the registry stays serializable
 * and tree-shakeable for sitemap, search, and related-tool lookups.
 */
export type ToolConfig = {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  tags: string[];
  addedDate: string;
  featured?: boolean;
  keywords?: string[];
  icon?: string;
  ogImage?: string;
  faq?: FaqItem[];
  jsonLdType?: 'SoftwareApplication' | 'WebApplication';
};
