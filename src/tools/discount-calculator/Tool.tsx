'use client';

import { useState } from 'react';

const num = (value: string): number | null => {
  if (value.trim() === '') {
    return null;
  }
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

const money = (value: number): string => value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

export const DiscountCalculator = () => {
  const [price, setPrice] = useState('');
  const [percent, setPercent] = useState('');

  const p = num(price);
  const pct = num(percent);

  const saved = p !== null && pct !== null ? p * (Math.min(pct, 100) / 100) : null;
  const final = p !== null && saved !== null ? p - saved : null;

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="disc-price" className="mb-2 block text-[13px] font-medium text-ink">
            Original price
          </label>
          <input id="disc-price" type="number" inputMode="decimal" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="10000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="disc-pct" className="mb-2 block text-[13px] font-medium text-ink">
            Discount (%)
          </label>
          <input id="disc-pct" type="number" inputMode="decimal" min="0" max="100" value={percent} onChange={(e) => setPercent(e.target.value)} placeholder="20" className={inputClass} />
        </div>
      </div>

      {saved !== null && final !== null ? (
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface-2 px-4 py-4 text-center">
            <div className="text-[12px] text-ink-4">You save</div>
            <div className="mt-1 text-[24px] font-semibold tabular-nums text-ink">{money(saved)}</div>
          </div>
          <div className="rounded-2xl border border-line bg-surface-2 px-4 py-4 text-center">
            <div className="text-[12px] text-ink-4">Final price</div>
            <div className="mt-1 text-[24px] font-semibold tabular-nums text-brand-strong">{money(final)}</div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
