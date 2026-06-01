'use client';

import { useState } from 'react';
import { ALL_TOOLS } from '@/utils/tools/registry';
import { searchTools } from '@/utils/tools/lookup';
import { trackEvent } from '@/utils/analytics';
import { ToolGrid } from '@/components/tools/ToolGrid';

/**
 * Homepage search field. Live-filters tools as the user types. Submits also
 * fire a `search_submitted` analytics event so we can see what users look for
 * (even if no result clicks).
 */
export const ToolSearch = () => {
  const [query, setQuery] = useState('');
  const trimmed = query.trim();
  const tools = trimmed ? searchTools(trimmed) : ALL_TOOLS;
  const showResults = trimmed.length > 0;

  return (
    <section aria-label="Search tools" className="mx-auto w-full max-w-2xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (trimmed) {
            trackEvent('search_submitted', { query: trimmed });
          }
        }}
      >
        <label htmlFor="tool-search" className="sr-only">
          Search tools
        </label>
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="pointer-events-none absolute left-5 top-1/2 size-[18px] -translate-y-1/2 text-ink-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="9" cy="9" r="6" />
            <path d="m17 17-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            id="tool-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a tool"
            autoComplete="off"
            className="w-full rounded-full border border-line bg-surface py-3.5 pl-12 pr-5 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:bg-surface focus:outline-none focus:ring-4 focus:ring-brand/15"
          />
        </div>
      </form>
      {showResults ? (
        <div className="mt-8">
          <p className="mb-4 text-[13px] text-ink-3">
            {tools.length} {tools.length === 1 ? 'result' : 'results'}
          </p>
          <ToolGrid tools={tools} emptyMessage="No tools match that search." />
        </div>
      ) : null}
    </section>
  );
};
