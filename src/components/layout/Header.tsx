import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SITE } from '@/utils/site';

/**
 * Top-of-page site header. Intentionally minimal: brand on the left, a couple
 * of links on the right. No mega menus, no sign-in CTA — this is a utility site.
 */
export const Header = () => (
  <header className="border-b border-neutral-200 bg-white">
    <Container>
      <div className="flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-neutral-900">
          {SITE.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-6 text-sm font-medium text-neutral-700">
            <li>
              <Link href="/" className="hover:text-neutral-900">
                Tools
              </Link>
            </li>
            <li>
              <Link href="/#categories" className="hover:text-neutral-900">
                Categories
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </Container>
  </header>
);
