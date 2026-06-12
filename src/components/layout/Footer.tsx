import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SITE } from '@/utils/site';

/**
 * Site footer. Single row of secondary links and a copyright line.
 */
export const Footer = () => (
  <footer className="mt-24 border-t border-line bg-surface-2/40">
    <Container>
      <div className="flex flex-col gap-4 py-10 text-[13px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <Image
            src="/toolboxng-logomark.png"
            alt={SITE.name}
            width={795}
            height={622}
            className="h-6 w-auto"
          />
          <p>
            © {new Date().getFullYear()} {SITE.name}. Free online tools.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-8">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                All tools
              </Link>
            </li>
            <li>
              <Link href="/sitemap.xml" className="transition-colors hover:text-ink">
                Sitemap
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </Container>
  </footer>
);
