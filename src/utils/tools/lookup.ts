import type { CategorySlug, ToolConfig } from './types';
import { ALL_TOOLS, TOOLS } from './registry';

/**
 * Returns the tool with the given slug, or undefined if no such tool exists.
 */
export const getToolBySlug = (slug: string): ToolConfig | undefined => TOOLS[slug];

/**
 * Returns tools sharing the given category, excluding the tool with `excludeSlug`.
 * Sorted by featured first, then most recently added.
 */
export const getRelatedTools = (category: CategorySlug, excludeSlug: string, limit = 4): ToolConfig[] =>
  ALL_TOOLS.filter((t) => t.category === category && t.slug !== excludeSlug)
    .sort((a, b) => {
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1;
      }
      return b.addedDate.localeCompare(a.addedDate);
    })
    .slice(0, limit);

/**
 * Returns all tools belonging to the given category, sorted by featured first
 * then alphabetically by title.
 */
export const getByCategory = (category: CategorySlug): ToolConfig[] =>
  ALL_TOOLS.filter((t) => t.category === category).sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    return a.title.localeCompare(b.title);
  });

/**
 * Returns featured tools sorted by addedDate desc.
 */
export const getFeaturedTools = (limit = 8): ToolConfig[] =>
  ALL_TOOLS.filter((t) => t.featured).sort((a, b) => b.addedDate.localeCompare(a.addedDate)).slice(0, limit);

/**
 * Returns the most recently added tools regardless of category.
 */
export const getRecentlyAdded = (limit = 8): ToolConfig[] =>
  [...ALL_TOOLS].sort((a, b) => b.addedDate.localeCompare(a.addedDate)).slice(0, limit);

/**
 * Case-insensitive substring match across title, description, tags, and keywords.
 * Returns matching tools ordered by title match first, then description match.
 */
export const searchTools = (query: string): ToolConfig[] => {
  const q = query.trim().toLowerCase();
  if (!q) {
    return ALL_TOOLS;
  }
  const scored = ALL_TOOLS.map((tool) => {
    const titleHit = tool.title.toLowerCase().includes(q);
    const descHit = tool.description.toLowerCase().includes(q);
    const tagHit = tool.tags.some((t) => t.toLowerCase().includes(q));
    const keywordHit = tool.keywords?.some((k) => k.toLowerCase().includes(q)) ?? false;
    let score = 0;
    if (titleHit) {
      score += 4;
    }
    if (descHit) {
      score += 2;
    }
    if (tagHit) {
      score += 1;
    }
    if (keywordHit) {
      score += 1;
    }
    return { tool, score };
  })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.map(({ tool }) => tool);
};
