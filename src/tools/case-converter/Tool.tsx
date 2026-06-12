'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'case-converter';

const words = (text: string): string[] => text.match(/[A-Za-z0-9]+/gu) ?? [];

const transforms: { key: string; label: string; fn: (text: string) => string }[] = [
  { key: 'upper', label: 'UPPERCASE', fn: (t) => t.toUpperCase() },
  { key: 'lower', label: 'lowercase', fn: (t) => t.toLowerCase() },
  {
    key: 'title',
    label: 'Title Case',
    fn: (t) => t.toLowerCase().replace(/\b\w/gu, (c) => c.toUpperCase()),
  },
  {
    key: 'sentence',
    label: 'Sentence case',
    fn: (t) => t.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/gu, (c) => c.toUpperCase()),
  },
  {
    key: 'camel',
    label: 'camelCase',
    fn: (t) =>
      words(t)
        .map((w, i) => (i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
        .join(''),
  },
  { key: 'snake', label: 'snake_case', fn: (t) => words(t).map((w) => w.toLowerCase()).join('_') },
  { key: 'kebab', label: 'kebab-case', fn: (t) => words(t).map((w) => w.toLowerCase()).join('-') },
];

export const CaseConverter = () => {
  const [text, setText] = useState('');
  const [mode, setMode] = useState('upper');
  const [copied, setCopied] = useState(false);

  const active = transforms.find((t) => t.key === mode);
  const output = active ? active.fn(text) : text;

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !output) {
      return;
    }
    await navigator.clipboard.writeText(output);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="cc-text" className="mb-2 block text-[13px] font-medium text-ink">
        Your text
      </label>
      <textarea
        id="cc-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        placeholder="Paste or type text to convert…"
        className={`${inputClass} resize-y`}
      />

      <div className="mt-5 flex flex-wrap gap-2">
        {transforms.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => {
              setMode(t.key);
              trackEvent('tool_used', { slug: SLUG, action: t.key });
            }}
            className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-150 ${
              mode === t.key
                ? 'bg-brand text-white shadow-soft'
                : 'border border-line bg-surface text-ink hover:bg-surface-2'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="cc-output" className="block text-[13px] font-medium text-ink">
            Result
          </label>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!output}
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <textarea
          id="cc-output"
          readOnly
          value={output}
          rows={5}
          placeholder="Your converted text appears here…"
          className={`${inputClass} resize-y bg-surface-2`}
        />
      </div>
    </div>
  );
};
