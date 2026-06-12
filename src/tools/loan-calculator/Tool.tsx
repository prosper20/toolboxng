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

export const LoanCalculator = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');

  const p = num(principal);
  const annualRate = num(rate);
  const termYears = num(years);

  let monthly: number | null = null;
  let total: number | null = null;
  let interest: number | null = null;
  if (p !== null && annualRate !== null && termYears !== null && p > 0 && termYears > 0) {
    const n = termYears * 12;
    const r = annualRate / 100 / 12;
    monthly = r === 0 ? p / n : (p * r * (1 + r) ** n) / ((1 + r) ** n - 1);
    total = monthly * n;
    interest = total - p;
  }

  const rows: { label: string; value: number | null; strong?: boolean }[] = [
    { label: 'Monthly payment', value: monthly, strong: true },
    { label: 'Total interest', value: interest },
    { label: 'Total repaid', value: total },
  ];

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="loan-principal" className="mb-2 block text-[13px] font-medium text-ink">
            Loan amount
          </label>
          <input
            id="loan-principal"
            type="number"
            inputMode="decimal"
            min="0"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="500000"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="loan-rate" className="mb-2 block text-[13px] font-medium text-ink">
            Interest rate (% / year)
          </label>
          <input
            id="loan-rate"
            type="number"
            inputMode="decimal"
            min="0"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="20"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="loan-years" className="mb-2 block text-[13px] font-medium text-ink">
            Term (years)
          </label>
          <input
            id="loan-years"
            type="number"
            inputMode="decimal"
            min="0"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            placeholder="2"
            className={inputClass}
          />
        </div>
      </div>

      {monthly !== null ? (
        <div className="mt-8 divide-y divide-line border-t border-line">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between py-3">
              <span className="text-[14px] text-ink-4">{r.label}</span>
              <span className={`tabular-nums ${r.strong ? 'text-[20px] font-semibold text-ink' : 'text-[15px] text-ink'}`}>
                {r.value === null ? '—' : money(r.value)}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
