'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'vat-calculator';

type Mode = 'add' | 'remove';

const num = (value: string): number | null => {
  if (value.trim() === '') {
    return null;
  }
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

const money = (value: number): string => value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const VatCalculator = () => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('7.5');
  const [mode, setMode] = useState<Mode>('add');

  const base = num(amount);
  const pct = num(rate);

  let net: number | null = null;
  let vat: number | null = null;
  let gross: number | null = null;
  if (base !== null && pct !== null) {
    if (mode === 'add') {
      net = base;
      vat = base * (pct / 100);
      gross = net + vat;
    } else {
      gross = base;
      net = base / (1 + pct / 100);
      vat = gross - net;
    }
  }

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  const tabClass = (active: boolean) =>
    `inline-flex flex-1 items-center justify-center rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-150 ${
      active ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
    }`;

  const rows: { label: string; value: number | null; strong?: boolean }[] = [
    { label: 'Net (excl. VAT)', value: net },
    { label: 'VAT', value: vat },
    { label: 'Gross (incl. VAT)', value: gross, strong: true },
  ];

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="mb-6 flex gap-2">
        <button
          type="button"
          onClick={() => {
            setMode('add');
            trackEvent('tool_used', { slug: SLUG, action: 'add' });
          }}
          className={tabClass(mode === 'add')}
        >
          Add VAT
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('remove');
            trackEvent('tool_used', { slug: SLUG, action: 'remove' });
          }}
          className={tabClass(mode === 'remove')}
        >
          Remove VAT
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="vat-amount" className="mb-2 block text-[13px] font-medium text-ink">
            {mode === 'add' ? 'Amount excluding VAT' : 'Amount including VAT'}
          </label>
          <input
            id="vat-amount"
            type="number"
            inputMode="decimal"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="10000"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="vat-rate" className="mb-2 block text-[13px] font-medium text-ink">
            VAT rate (%)
          </label>
          <input
            id="vat-rate"
            type="number"
            inputMode="decimal"
            min="0"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="7.5"
            className={inputClass}
          />
          <p className="mt-1.5 text-[12px] text-ink-4">Nigeria's standard VAT rate is 7.5%.</p>
        </div>
      </div>

      {net !== null ? (
        <div className="mt-8 divide-y divide-line border-t border-line">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between py-3">
              <span className="text-[14px] text-ink-4">{r.label}</span>
              <span className={`tabular-nums ${r.strong ? 'text-[18px] font-semibold text-ink' : 'text-[15px] text-ink'}`}>
                {r.value === null ? '—' : money(r.value)}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
