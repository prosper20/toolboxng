import Link from 'next/link';
import { AdSlot } from '@/components/ads/AdSlot';
import { Container } from '@/components/layout/Container';
import { ToolGrid } from '@/components/tools/ToolGrid';
import { ToolHero } from '@/components/tools/ToolHero';
import { ToolSearch } from '@/components/tools/ToolSearch';
import { ToolSEOContent } from '@/components/tools/ToolSEOContent';
import { ALL_CATEGORIES } from '@/utils/tools/categories';
import { getByCategory, getFeaturedTools, getRecentlyAdded } from '@/utils/tools/lookup';
import { SITE } from '@/utils/site';

export default function HomePage() {
  const featured = getFeaturedTools();
  const recent = getRecentlyAdded();

  return (
    <Container className="pb-16">
      <ToolHero />

      <ToolSearch />

      {featured.length > 0 ? (
        <section className="mt-24">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-[28px] font-semibold tracking-tight text-ink">Featured tools</h2>
              <p className="mt-1 text-[14px] text-ink-3">Most-used tools, in one place.</p>
            </div>
          </div>
          <ToolGrid tools={featured} />
        </section>
      ) : null}

      <section id="categories" className="mt-24 scroll-mt-24">
        <div className="mb-8">
          <h2 className="text-[28px] font-semibold tracking-tight text-ink">Browse by category</h2>
          <p className="mt-1 text-[14px] text-ink-3">
            Pick a category to see every tool inside it.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_CATEGORIES.map((category) => {
            const tools = getByCategory(category.slug);
            return (
              <div
                key={category.slug}
                className="rounded-2xl border border-line bg-surface p-6 shadow-soft transition-shadow hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div className="text-2xl" aria-hidden="true">
                    {category.icon}
                  </div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-ink-4">
                    {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                  </span>
                </div>
                <h3 className="mt-4 text-[16px] font-semibold tracking-tight text-ink">
                  {category.label}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-3">
                  {category.description}
                </p>
                {tools.length > 0 ? (
                  <ul className="mt-5 space-y-2 border-t border-line pt-4 text-[13px]">
                    {tools.slice(0, 4).map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          href={`/tool/${tool.slug}`}
                          className="text-ink-2 transition-colors hover:text-brand"
                        >
                          {tool.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {recent.length > 0 ? (
        <section className="mt-24">
          <div className="mb-8">
            <h2 className="text-[28px] font-semibold tracking-tight text-ink">Recently added</h2>
            <p className="mt-1 text-[14px] text-ink-3">
              The latest tools to land on {SITE.name}.
            </p>
          </div>
          <ToolGrid tools={recent} />
        </section>
      ) : null}

      <div className="mt-24">
        <ToolSEOContent title={`What is ${SITE.name}?`}>
          <p>
            {SITE.name} is a free collection of focused online tools you can use without an
            account, a sign-up form, or a subscription. Every tool runs in your browser — your
            data never leaves your device.
          </p>
          <p>
            The catalogue is built for everyday tasks: generating a WhatsApp click-to-chat link,
            counting words, compressing an image, drafting an invoice, or grabbing a QR code. New
            tools are added regularly.
          </p>
          <h3>Why use {SITE.name}?</h3>
          <ul>
            <li>
              <strong>No sign-up.</strong> No accounts, no email walls, no paywalls.
            </li>
            <li>
              <strong>Private by default.</strong> Tools work entirely in your browser whenever
              possible.
            </li>
            <li>
              <strong>Fast.</strong> Static pages, no bloated SPA shell, minimal JavaScript.
            </li>
            <li>
              <strong>Focused.</strong> Each tool does one thing well.
            </li>
          </ul>
        </ToolSEOContent>
      </div>

      <div className="mt-20">
        <AdSlot slot="homepage-bottom" />
      </div>
    </Container>
  );
}
