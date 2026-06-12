'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'hash-generator';

const ALGOS = ['SHA-256', 'SHA-1', 'SHA-384', 'SHA-512'] as const;
type Algo = (typeof ALGOS)[number];

const toHex = (buffer: ArrayBuffer): string =>
  Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

export const HashGenerator = () => {
  const [text, setText] = useState('');
  const [algo, setAlgo] = useState<Algo>('SHA-256');
  const [hash, setHash] = useState('');
  const [copied, setCopied] = useState(false);

  const compute = async (value: string, algorithm: Algo) => {
    if (value === '') {
      setHash('');
      return;
    }
    const digest = await crypto.subtle.digest(algorithm, new TextEncoder().encode(value));
    setHash(toHex(digest));
  };

  const handleText = (value: string) => {
    setText(value);
    void compute(value, algo);
  };

  const handleAlgo = (next: Algo) => {
    setAlgo(next);
    trackEvent('tool_used', { slug: SLUG, action: next });
    void compute(text, next);
  };

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !hash) {
      return;
    }
    await navigator.clipboard.writeText(hash);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="mb-5 flex flex-wrap gap-2">
        {ALGOS.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => handleAlgo(a)}
            className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-150 ${
              algo === a ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      <label htmlFor="hash-in" className="mb-2 block text-[13px] font-medium text-ink">
        Text to hash
      </label>
      <textarea
        id="hash-in"
        value={text}
        onChange={(e) => handleText(e.target.value)}
        rows={5}
        spellCheck={false}
        placeholder="Type or paste text…"
        className={`${inputClass} resize-y`}
      />

      <div className="mt-5 mb-2 flex items-center justify-between">
        <span className="text-[13px] font-medium text-ink">{algo} hash</span>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!hash}
          className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="min-h-[56px] break-all rounded-xl border border-line bg-surface-2 px-4 py-3 font-mono text-[13px] text-ink">
        {hash || <span className="text-ink-4">The hash appears here as you type.</span>}
      </div>
    </div>
  );
};
