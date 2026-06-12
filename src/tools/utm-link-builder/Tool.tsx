'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'utm-link-builder';

type Params = {
  url: string;
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
};

type Result = { ok: true; output: string } | { ok: false; error: string };

const build = (p: Params): Result => {
  if (p.url.trim() === '') {
    return { ok: true, output: '' };
  }
  let parsed: URL;
  try {
    parsed = new URL(p.url.trim());
  } catch {
    return { ok: false, error: 'Enter a full URL including https://' };
  }
  const map: [string, string][] = [
    ['utm_source', p.source],
    ['utm_medium', p.medium],
    ['utm_campaign', p.campaign],
    ['utm_term', p.term],
    ['utm_content', p.content],
  ];
  for (const [key, value] of map) {
    if (value.trim()) {
      parsed.searchParams.set(key, value.trim());
    }
  }
  return { ok: true, output: parsed.toString() };
};

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

export const UtmLinkBuilder = () => {
  const [params, setParams] = useState<Params>({
    url: '',
    source: '',
    medium: '',
    campaign: '',
    term: '',
    content: '',
  });
  const [copied, setCopied] = useState(false);

  const result = build(params);
  const output = result.ok ? result.output : '';
  const set = (key: keyof Params) => (value: string) => setParams((prev) => ({ ...prev, [key]: value }));

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !output) {
      return;
    }
    await navigator.clipboard.writeText(output);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const fields: { key: keyof Params; label: string; placeholder: string; required?: boolean }[] = [
    { key: 'source', label: 'Campaign source (utm_source)', placeholder: 'google, facebook, newsletter', required: true },
    { key: 'medium', label: 'Campaign medium (utm_medium)', placeholder: 'cpc, social, email', required: true },
    { key: 'campaign', label: 'Campaign name (utm_campaign)', placeholder: 'summer_sale', required: true },
    { key: 'term', label: 'Campaign term (utm_term)', placeholder: 'running+shoes (optional)' },
    { key: 'content', label: 'Campaign content (utm_content)', placeholder: 'logolink, textlink (optional)' },
  ];

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="space-y-5">
        <div>
          <label htmlFor="utm-url" className="mb-2 block text-[13px] font-medium text-ink">
            Website URL
          </label>
          <input
            id="utm-url"
            type="url"
            value={params.url}
            onChange={(e) => {
              set('url')(e.target.value);
              if (e.target.value.length === 1) {
                trackEvent('tool_used', { slug: SLUG, action: 'build' });
              }
            }}
            placeholder="https://example.com/landing"
            className={inputClass}
          />
        </div>
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`utm-${f.key}`} className="mb-2 block text-[13px] font-medium text-ink">
              {f.label}
            </label>
            <input
              id={`utm-${f.key}`}
              type="text"
              value={params[f.key]}
              onChange={(e) => set(f.key)(e.target.value)}
              placeholder={f.placeholder}
              autoComplete="off"
              className={inputClass}
            />
          </div>
        ))}
      </div>

      {result.ok ? null : (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">{result.error}</p>
      )}

      {output ? (
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-medium text-ink">Your tracking URL</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="break-all rounded-xl border border-line bg-surface-2 px-4 py-3 font-mono text-[13px] text-ink">
            {output}
          </p>
        </div>
      ) : null}
    </div>
  );
};
