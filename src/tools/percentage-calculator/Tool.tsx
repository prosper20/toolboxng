'use client';

import { useState } from 'react';

const num = (value: string): number | null => {
  if (value.trim() === '') {
    return null;
  }
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

const format = (value: number): string =>
  Number(value.toFixed(4)).toLocaleString(undefined, { maximumFractionDigits: 4 });

const inputClass =
  'w-24 rounded-xl border border-line bg-surface px-3 py-2 text-[15px] text-ink shadow-soft transition-all focus:border-brand focus:outline-none';

const resultClass = 'mt-3 rounded-xl border border-line bg-surface-2 px-4 py-3 text-[15px] text-ink-4';

export const PercentageCalculator = () => {
  const [aOf, setAOf] = useState('');
  const [bOf, setBOf] = useState('');
  const [xIs, setXIs] = useState('');
  const [yIs, setYIs] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const a1 = num(aOf);
  const b1 = num(bOf);
  const a2 = num(xIs);
  const b2 = num(yIs);
  const a3 = num(from);
  const b3 = num(to);

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-7">
        <h3 className="mb-3 text-[14px] font-semibold text-ink">What is X% of Y?</h3>
        <div className="flex flex-wrap items-center gap-2 text-[15px] text-ink-4">
          What is
          <input type="number" inputMode="decimal" value={aOf} onChange={(e) => setAOf(e.target.value)} className={inputClass} aria-label="percentage" />
          % of
          <input type="number" inputMode="decimal" value={bOf} onChange={(e) => setBOf(e.target.value)} className={inputClass} aria-label="value" />
          ?
        </div>
        {a1 !== null && b1 !== null ? (
          <div className={resultClass}>
            {format(a1)}% of {format(b1)} is <strong className="text-ink">{format((a1 / 100) * b1)}</strong>
          </div>
        ) : null}
      </div>

      <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-7">
        <h3 className="mb-3 text-[14px] font-semibold text-ink">X is what percent of Y?</h3>
        <div className="flex flex-wrap items-center gap-2 text-[15px] text-ink-4">
          <input type="number" inputMode="decimal" value={xIs} onChange={(e) => setXIs(e.target.value)} className={inputClass} aria-label="part" />
          is what percent of
          <input type="number" inputMode="decimal" value={yIs} onChange={(e) => setYIs(e.target.value)} className={inputClass} aria-label="whole" />
          ?
        </div>
        {a2 !== null && b2 !== null && b2 !== 0 ? (
          <div className={resultClass}>
            {format(a2)} is <strong className="text-ink">{format((a2 / b2) * 100)}%</strong> of {format(b2)}
          </div>
        ) : null}
      </div>

      <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-7">
        <h3 className="mb-3 text-[14px] font-semibold text-ink">Percentage increase or decrease</h3>
        <div className="flex flex-wrap items-center gap-2 text-[15px] text-ink-4">
          From
          <input type="number" inputMode="decimal" value={from} onChange={(e) => setFrom(e.target.value)} className={inputClass} aria-label="from value" />
          to
          <input type="number" inputMode="decimal" value={to} onChange={(e) => setTo(e.target.value)} className={inputClass} aria-label="to value" />
        </div>
        {a3 !== null && b3 !== null && a3 !== 0 ? (
          <div className={resultClass}>
            That is{' '}
            <strong className="text-ink">
              {(b3 - a3) / a3 >= 0 ? 'an increase' : 'a decrease'} of {format(Math.abs(((b3 - a3) / a3) * 100))}%
            </strong>
          </div>
        ) : null}
      </div>
    </div>
  );
};
