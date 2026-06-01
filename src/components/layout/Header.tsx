import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SITE } from '@/utils/site';

/**
 * Top-of-page site header. Intentionally minimal: brand on the left, a couple
 * of links on the right. No mega menus, no sign-in CTA — this is a utility site.
 */
export const Header = () => (
  <header className="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur-xl backdrop-saturate-150">
    <Container>
      <div className="flex h-14 items-center justify-between">
        <Link
          href="/"
          className="text-[17px] font-semibold tracking-tight text-ink transition-colors hover:text-brand"
        >
          {SITE.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-8 text-[13px] font-medium text-ink-3">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Tools
              </Link>
            </li>
            <li>
              <Link href="/#categories" className="transition-colors hover:text-ink">
                Categories
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </Container>
  </header>
);
