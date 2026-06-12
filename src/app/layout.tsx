import type { Metadata, Viewport } from 'next';
import { AdSenseScript } from '@/components/ads/AdSenseScript';
import { Analytics } from '@/components/analytics/Analytics';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Env } from '@/libs/Env';
import { SITE, getSiteUrl } from '@/utils/site';
import '@/styles/global.css';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE.name} - ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name} - ${SITE.tagline}`,
    description: SITE.description,
    url: getSiteUrl(),
  },
  twitter: {
    card: 'summary_large_image',
    site: SITE.twitterHandle,
    title: `${SITE.name} - ${SITE.tagline}`,
    description: SITE.description,
  },
  icons: [
    { rel: 'apple-touch-icon', url: '/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', url: '/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', url: '/favicon-16x16.png' },
    { rel: 'icon', url: '/favicon.ico' },
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout(props: { children: React.ReactNode }) {
  const gaId = Env.NEXT_PUBLIC_GA_ID;
  const clarityId = Env.NEXT_PUBLIC_CLARITY_ID;
  const adsenseClient = Env.NEXT_PUBLIC_ADSENSE_CLIENT;
  return (
    <html lang={SITE.locale}>
      <head>
        {gaId ? <link rel="preconnect" href="https://www.googletagmanager.com" /> : null}
        {clarityId ? <link rel="preconnect" href="https://www.clarity.ms" /> : null}
        {adsenseClient ? <link rel="preconnect" href="https://pagead2.googlesyndication.com" /> : null}
        {adsenseClient ? <meta name="google-adsense-account" content={adsenseClient} /> : null}
        <meta name="apple-mobile-web-app-title" content="ToolBoxng" />
      </head>
      <body className="flex min-h-screen flex-col bg-page text-ink antialiased">
        <Analytics />
        <AdSenseScript />
        <Header />
        <main className="flex-1">{props.children}</main>
        <Footer />
      </body>
    </html>
  );
}
