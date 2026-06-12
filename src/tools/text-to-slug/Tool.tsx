'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'text-to-slug';

const DIACRITICS = /[̀-ͯ]/gu;

const slugify = (text: string, separator: string): string => {
  const base = text
    .normalize('NFKD')
    .replace(DIACRITICS, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/gu, separator);
  return base.replace(new RegExp(`^${separator}+|${separator}+$`, 'gu'), '');
};

export const TextToSlug = () => {
  const [text, setText] = useState('');
  const [separator, setSeparator] = useState('-');
  const [copied, setCopied] = useState(false);

  const slug = slugify(text, separator);

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !slug) {
      return;
    }
    await navigator.clipboard.writeText(slug);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="slug-in" className="mb-2 block text-[13px] font-medium text-ink">
        Title or text
      </label>
      <input
        id="slug-in"
        type="text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (e.target.value.length === 1) {
            trackEvent('tool_used', { slug: SLUG, action: 'slugify' });
          }
        }}
        placeholder="10 Best Tools for Small Businesses in Lagos!"
        className={inputClass}
      />

      <div className="mt-4 flex items-center gap-2">
        <span className="text-[13px] font-medium text-ink">Separator</span>
        {['-', '_'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSeparator(s)}
            className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-150 ${
              separator === s ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
            }`}
          >
            {s === '-' ? 'Hyphen (-)' : 'Underscore (_)'}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[13px] font-medium text-ink">Slug</span>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!slug}
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="min-h-[48px] break-all rounded-xl border border-line bg-surface-2 px-4 py-3 font-mono text-[14px] text-ink">
          {slug || <span className="text-ink-4">your-slug-appears-here</span>}
        </div>
      </div>
    </div>
  );
};
