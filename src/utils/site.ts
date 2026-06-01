import { Env } from '@/libs/Env';

/**
 * Central site-wide constants. Add new fields here rather than scattering them.
 */
export const SITE = {
  name: 'ToolboxNG',
  shortName: 'ToolboxNG',
  domain: 'toolboxng.site',
  description: 'Free online tools for everyday tasks. No login. No ads on tools you love.',
  tagline: 'All your everyday tools, in one place.',
  twitterHandle: '@toolboxng',
  locale: 'en',
  defaultCountryDialCode: '234',
};

/**
 * Resolves the public base URL of the application, preferring NEXT_PUBLIC_SITE_URL,
 * falling back to NEXT_PUBLIC_APP_URL, then localhost.
 * @returns The absolute base URL with no trailing slash.
 */
export const getSiteUrl = () => {
  const raw = Env.NEXT_PUBLIC_SITE_URL ?? Env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  return raw.replace(/\/$/u, '');
};
