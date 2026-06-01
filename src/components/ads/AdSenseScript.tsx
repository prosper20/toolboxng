import Script from 'next/script';
import { Env } from '@/libs/Env';

/**
 * Loads the AdSense base script in the root layout. No-ops when
 * NEXT_PUBLIC_ADSENSE_CLIENT is not set so local dev stays clean.
 * Strategy "afterInteractive" keeps it out of the critical render path.
 */
export const AdSenseScript = () => {
  const client = Env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (!client) {
    return null;
  }
  return (
    <Script
      id="adsense-base"
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      async
    />
  );
};
