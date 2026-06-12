import { detectBot } from '@arcjet/next';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import arcjet from '@/libs/Arcjet';

// Bot detection - allow search engines, preview crawlers, and uptime monitors.
const aj = arcjet.withRule(
  detectBot({
    mode: 'LIVE',
    allow: [
      'CATEGORY:SEARCH_ENGINE',
      'CATEGORY:PREVIEW',
      'CATEGORY:MONITOR',
    ],
  }),
);

/**
 * Middleware proxy. Uses process.env directly (not the validated Env) to keep
 * the middleware bundle small. Skips Arcjet entirely when ARCJET_KEY is unset.
 */
export default async function proxy(request: NextRequest) {
  if (process.env.ARCJET_KEY) {
    const decision = await aj.protect(request);
    if (decision.isDenied()) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  }
  return NextResponse.next();
}

export const config = {
  // Match all pathnames except for static files, _next internals, and monitoring.
  matcher: '/((?!_next|_vercel|monitoring|api|.*\\..*).*)',
};
