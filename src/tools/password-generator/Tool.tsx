'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'password-generator';

const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  number: '0123456789',
  symbol: '!@#$%^&*()-_=+[]{};:,.?',
};

type Options = { length: number; lower: boolean; upper: boolean; number: boolean; symbol: boolean };

const generate = (options: Options): string => {
  let charset = '';
  if (options.lower) {
    charset += SETS.lower;
  }
  if (options.upper) {
    charset += SETS.upper;
  }
  if (options.number) {
    charset += SETS.number;
  }
  if (options.symbol) {
    charset += SETS.symbol;
  }
  if (charset === '') {
    return '';
  }
  const random = crypto.getRandomValues(new Uint32Array(options.length));
  let out = '';
  for (let i = 0; i < options.length; i += 1) {
    out += charset[random[i]! % charset.length];
  }
  return out;
};

const strengthLabel = (length: number, sets: number): { label: string; pct: number } => {
  const score = length * sets;
  if (score >= 56) {
    return { label: 'Very strong', pct: 100 };
  }
  if (score >= 40) {
    return { label: 'Strong', pct: 75 };
  }
  if (score >= 24) {
    return { label: 'Fair', pct: 50 };
  }
  return { label: 'Weak', pct: 25 };
};

export const PasswordGenerator = () => {
  const [length, setLength] = useState(16);
  const [lower, setLower] = useState(true);
  const [upper, setUpper] = useState(true);
  const [number, setNumber] = useState(true);
  const [symbol, setSymbol] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const options: Options = { length, lower, upper, number, symbol };
  const activeSets = [lower, upper, number, symbol].filter(Boolean).length;
  const strength = strengthLabel(length, activeSets);

  const handleGenerate = () => {
    setPassword(generate(options));
    trackEvent('tool_used', { slug: SLUG, action: 'generate' });
  };

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !password) {
      return;
    }
    await navigator.clipboard.writeText(password);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const toggles: { label: string; value: boolean; set: (v: boolean) => void }[] = [
    { label: 'Lowercase (a-z)', value: lower, set: setLower },
    { label: 'Uppercase (A-Z)', value: upper, set: setUpper },
    { label: 'Numbers (0-9)', value: number, set: setNumber },
    { label: 'Symbols (!@#)', value: symbol, set: setSymbol },
  ];

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-3">
        <code className="w-full overflow-x-auto font-mono text-[15px] text-ink">
          {password || <span className="text-ink-4">Click Generate to create a password</span>}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!password}
          className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-[12px] font-medium text-ink transition-all duration-150 hover:border-line-strong hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      {password ? (
        <div className="mt-3 flex items-center gap-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${strength.pct}%` }} />
          </div>
          <span className="shrink-0 text-[12px] font-medium text-ink-3">{strength.label}</span>
        </div>
      ) : null}

      <div className="mt-7">
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="pw-length" className="text-[13px] font-medium text-ink">
            Length
          </label>
          <span className="text-[13px] font-semibold tabular-nums text-ink">{length}</span>
        </div>
        <input
          id="pw-length"
          type="range"
          min="6"
          max="48"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-brand"
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {toggles.map((t) => (
          <label key={t.label} className="flex items-center gap-2 text-[14px] text-ink">
            <input type="checkbox" checked={t.value} onChange={(e) => t.set(e.target.checked)} className="size-4 accent-brand" />
            {t.label}
          </label>
        ))}
      </div>

      <button
        type="button"
        onClick={handleGenerate}
        disabled={activeSets === 0}
        className="mt-7 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        Generate password
      </button>
      {activeSets === 0 ? <p className="mt-2 text-[12px] text-red-600">Select at least one character type.</p> : null}
    </div>
  );
};
