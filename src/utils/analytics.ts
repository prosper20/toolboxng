/**
 * Known analytics event names. Keep this list short and intentional — adding a
 * new name here is the only place to declare a new tracked event.
 */
export type AnalyticsEvent =
  | 'tool_viewed'
  | 'tool_used'
  | 'copy_clicked'
  | 'share_clicked'
  | 'search_submitted';

type GtagFn = (command: 'event', name: string, params?: Record<string, unknown>) => void;
type ClarityFn = (command: string, ...args: unknown[]) => void;

declare global {
  // oxlint-disable-next-line typescript/consistent-type-definitions
  interface Window {
    gtag?: GtagFn;
    clarity?: ClarityFn;
    adsbygoogle?: unknown[];
    dataLayer?: unknown[];
  }
}

/**
 * Fires a single tracked event to GA4 (window.gtag) and Microsoft Clarity
 * (window.clarity), both optional. No-op when called server-side or when
 * neither global is present.
 */
export const trackEvent = (name: AnalyticsEvent, params?: Record<string, unknown>) => {
  if (typeof window === 'undefined') {
    return;
  }
  window.gtag?.('event', name, params);
  if (params && Object.keys(params).length > 0) {
    const firstKey = Object.keys(params)[0];
    if (firstKey !== undefined) {
      const firstValue = params[firstKey];
      window.clarity?.('set', firstKey, String(firstValue));
    }
  }
  window.clarity?.('event', name);
};
