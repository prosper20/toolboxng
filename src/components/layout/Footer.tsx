import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SITE } from '@/utils/site';

/**
 * Site footer. Single row of secondary links and a copyright line.
 */
export const Footer = () => (
  <footer className="mt-24 border-t border-neutral-200 bg-white">
    <Container>
      <div className="flex flex-col gap-4 py-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name}. Free online tools.
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-6">
            <li>
              <Link href="/" className="hover:text-neutral-900">
                All tools
              </Link>
            </li>
            <li>
              <Link href="/sitemap.xml" className="hover:text-neutral-900">
                Sitemap
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </Container>
  </footer>
);
