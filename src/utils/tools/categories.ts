import type { Category, CategorySlug } from './types';

/**
 * Source of truth for tool categories. Keyed by slug to enforce uniqueness via
 * TypeScript. New categories should be added here before being referenced by
 * any tool in the registry.
 */
export const CATEGORIES: Record<CategorySlug, Category> = {
  business: {
    slug: 'business',
    label: 'Business',
    description: 'Tools that help you run and grow a business.',
    icon: '💼',
    order: 1,
  },
  productivity: {
    slug: 'productivity',
    label: 'Productivity',
    description: 'Get more done with less effort.',
    icon: '⚡',
    order: 2,
  },
  utility: {
    slug: 'utility',
    label: 'Utility',
    description: 'Quick everyday helpers.',
    icon: '🧰',
    order: 3,
  },
  social: {
    slug: 'social',
    label: 'Social',
    description: 'Tools for social platforms and sharing.',
    icon: '💬',
    order: 4,
  },
  developer: {
    slug: 'developer',
    label: 'Developer',
    description: 'Utilities for builders.',
    icon: '⌨️',
    order: 5,
  },
  media: {
    slug: 'media',
    label: 'Media',
    description: 'Image, audio, and document tools.',
    icon: '🖼️',
    order: 6,
  },
};

export const ALL_CATEGORIES: Category[] = Object.values(CATEGORIES).sort(
  (a, b) => a.order - b.order,
);
