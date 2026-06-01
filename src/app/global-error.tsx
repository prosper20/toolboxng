'use client';

import * as Sentry from '@sentry/nextjs';
import NextError from 'next/error';
import { useEffect } from 'react';
import { isSentryEnabled } from '@/components/analytics/SentryGate';

export default function GlobalError(props: { error: Error & { digest?: string } }) {
  useEffect(() => {
    if (isSentryEnabled()) {
      Sentry.captureException(props.error);
    }
  }, [props.error]);

  return (
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
