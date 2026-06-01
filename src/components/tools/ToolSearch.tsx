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
    <section aria-label="Search tools" className="mx-auto w-full max-w-3xl">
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
        <input
          id="tool-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a tool…"
          autoComplete="off"
          className="w-full rounded-lg border border-neutral-300 bg-white px-5 py-4 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
        />
      </form>
      {showResults ? (
        <div className="mt-6">
          <p className="mb-3 text-sm text-neutral-600">
            {tools.length} {tools.length === 1 ? 'result' : 'results'}
          </p>
          <ToolGrid tools={tools} emptyMessage="No tools match that search." />
        </div>
      ) : null}
    </section>
  );
};
