import Link from 'next/link';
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
    <Container className="pb-12">
      <ToolHero />

      <ToolSearch />

      {featured.length > 0 ? (
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-neutral-900">Featured tools</h2>
          <p className="mt-1 text-sm text-neutral-600">Most-used tools, in one place.</p>
          <div className="mt-6">
            <ToolGrid tools={featured} />
          </div>
        </section>
      ) : null}

      <section id="categories" className="mt-20 scroll-mt-24">
        <h2 className="text-2xl font-bold text-neutral-900">Browse by category</h2>
        <p className="mt-1 text-sm text-neutral-600">Pick a category to see every tool inside it.</p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_CATEGORIES.map((category) => {
            const tools = getByCategory(category.slug);
            return (
              <div
                key={category.slug}
                className="rounded-lg border border-neutral-200 bg-white p-5"
              >
                <div className="text-2xl" aria-hidden="true">
                  {category.icon}
                </div>
                <h3 className="mt-2 text-base font-semibold text-neutral-900">{category.label}</h3>
                <p className="mt-1 text-sm text-neutral-600">{category.description}</p>
                <p className="mt-3 text-xs font-medium text-neutral-500">
                  {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                </p>
                {tools.length > 0 ? (
                  <ul className="mt-3 space-y-1 text-sm">
                    {tools.slice(0, 4).map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          href={`/tool/${tool.slug}`}
                          className="text-neutral-700 hover:text-neutral-900 hover:underline"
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
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-neutral-900">Recently added</h2>
          <p className="mt-1 text-sm text-neutral-600">The latest tools to land on {SITE.name}.</p>
          <div className="mt-6">
            <ToolGrid tools={recent} />
          </div>
        </section>
      ) : null}

      <ToolSEOContent title={`What is ${SITE.name}?`}>
        <p>
          {SITE.name} is a free collection of focused online tools you can use without an account,
          a sign-up form, or a subscription. Every tool runs in your browser — your data never
          leaves your device.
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
    </Container>
  );
}
