'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'json-formatter';

type Result = { ok: true; output: string } | { ok: false; error: string };

const process = (input: string, indent: number): Result => {
  if (input.trim() === '') {
    return { ok: true, output: '' };
  }
  try {
    const parsed: unknown = JSON.parse(input);
    return { ok: true, output: JSON.stringify(parsed, null, indent) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Invalid JSON' };
  }
};

export const JsonFormatter = () => {
  const [input, setInput] = useState('');
  const [indent, setIndent] = useState(2);
  const [copied, setCopied] = useState(false);

  const result = process(input, indent);

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !result.ok || !result.output) {
      return;
    }
    await navigator.clipboard.writeText(result.output);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 font-mono text-[13px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-[13px] font-medium text-ink">Indent</span>
        {[2, 4].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setIndent(n)}
            className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-150 ${
              indent === n ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
            }`}
          >
            {n} spaces
          </button>
        ))}
        <button
          type="button"
          onClick={() => setIndent(0)}
          className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-150 ${
            indent === 0 ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
          }`}
        >
          Minify
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div>
          <label htmlFor="json-in" className="mb-2 block text-[13px] font-medium text-ink">
            Input
          </label>
          <textarea
            id="json-in"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (e.target.value.length === 1) {
                trackEvent('tool_used', { slug: SLUG, action: 'format' });
              }
            }}
            rows={14}
            spellCheck={false}
            placeholder={'{"hello": "world"}'}
            className={`${inputClass} resize-y`}
          />
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="json-out" className="block text-[13px] font-medium text-ink">
              Output
            </label>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!result.ok || !result.output}
              className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <textarea
            id="json-out"
            readOnly
            value={result.ok ? result.output : ''}
            rows={14}
            spellCheck={false}
            placeholder="Formatted JSON appears here…"
            className={`${inputClass} resize-y bg-surface-2`}
          />
        </div>
      </div>

      {result.ok ? null : (
        <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          {result.error}
        </p>
      )}
    </div>
  );
};
