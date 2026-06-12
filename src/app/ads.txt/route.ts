import { Env } from '@/libs/Env';

/**
 * Serves the AdSense `ads.txt` file from the validated publisher ID so it
 * stays in sync with `NEXT_PUBLIC_ADSENSE_CLIENT` and is never hardcoded.
 * Returns 404 when no client is configured (local dev / pre-setup).
 */
export function GET() {
  const client = Env.NEXT_PUBLIC_ADSENSE_CLIENT; // "ca-pub-XXXX"
  if (!client) {
    return new Response('', { status: 404 });
  }
  const pubId = client.replace(/^ca-/, ''); // "pub-XXXX"
  const body = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
  return new Response(body, {
    headers: { 'content-type': 'text/plain' },
  });
}
