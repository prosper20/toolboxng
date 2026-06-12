'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { numberToWords } from './numberToWords';

const SLUG = 'naira-to-words';
const MAX = 999_999_999_999_999;

const capitalise = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

const toWords = (raw: string): string | null => {
  const cleaned = raw.replace(/[,\s₦]/gu, '');
  if (cleaned === '' || !/^\d+(\.\d{0,2})?$/u.test(cleaned)) {
    return null;
  }
  const [whole, frac = ''] = cleaned.split('.');
  const naira = Number.parseInt(whole || '0', 10);
  if (naira > MAX) {
    return null;
  }
  const kobo = Number.parseInt(frac.padEnd(2, '0').slice(0, 2) || '0', 10);
  let phrase = `${numberToWords(naira)} naira`;
  if (kobo > 0) {
    phrase += ` and ${numberToWords(kobo)} kobo`;
  }
  return `${capitalise(phrase)} only`;
};

export const NairaToWords = () => {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const words = toWords(input);
  const showError = input.trim().length > 0 && words === null;

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !words) {
      return;
    }
    await navigator.clipboard.writeText(words);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="naira-amount" className="mb-2 block text-[13px] font-medium text-ink">
        Amount (₦)
      </label>
      <input
        id="naira-amount"
        type="text"
        inputMode="decimal"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          if (e.target.value.length === 1) {
            trackEvent('tool_used', { slug: SLUG, action: 'convert' });
          }
        }}
        placeholder="1,250,000.50"
        className={inputClass}
      />
      {showError ? (
        <p className="mt-2 text-[12px] text-red-600">Enter a valid amount (numbers, with up to two decimal places for kobo).</p>
      ) : null}

      {words ? (
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-medium text-ink">In words</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-[15px] leading-relaxed text-ink">
            {words}
          </p>
        </div>
      ) : null}
    </div>
  );
};
