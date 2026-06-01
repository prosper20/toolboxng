import { Env } from '@/libs/Env';

/**
 * True when Sentry should be active. Opt-in via NEXT_PUBLIC_SENTRY_ENABLED='true'.
 * Centralised so app code can guard `Sentry.captureException` calls without
 * importing Sentry conditionally.
 */
export const isSentryEnabled = (): boolean => Env.NEXT_PUBLIC_SENTRY_ENABLED === 'true';
