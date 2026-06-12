'use client';

import { useState } from 'react';

type Unit = 'metric' | 'imperial';

const num = (value: string): number | null => {
  if (value.trim() === '') {
    return null;
  }
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};

const category = (bmi: number): string => {
  if (bmi < 18.5) {
    return 'Underweight';
  }
  if (bmi < 25) {
    return 'Normal weight';
  }
  if (bmi < 30) {
    return 'Overweight';
  }
  return 'Obese';
};

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

export const BmiCalculator = () => {
  const [unit, setUnit] = useState<Unit>('metric');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [weightLb, setWeightLb] = useState('');

  let bmi: number | null = null;
  if (unit === 'metric') {
    const h = num(heightCm);
    const w = num(weightKg);
    if (h !== null && w !== null) {
      bmi = w / (h / 100) ** 2;
    }
  } else {
    const h = num(heightIn);
    const w = num(weightLb);
    if (h !== null && w !== null) {
      bmi = (w / h ** 2) * 703;
    }
  }

  const tabClass = (active: boolean) =>
    `inline-flex flex-1 items-center justify-center rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-150 ${
      active ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
    }`;

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="mb-6 flex gap-2">
        <button type="button" onClick={() => setUnit('metric')} className={tabClass(unit === 'metric')}>
          Metric (cm, kg)
        </button>
        <button type="button" onClick={() => setUnit('imperial')} className={tabClass(unit === 'imperial')}>
          Imperial (in, lb)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {unit === 'metric' ? (
          <>
            <div>
              <label htmlFor="bmi-h" className="mb-2 block text-[13px] font-medium text-ink">
                Height (cm)
              </label>
              <input id="bmi-h" type="number" inputMode="decimal" min="0" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} placeholder="170" className={inputClass} />
            </div>
            <div>
              <label htmlFor="bmi-w" className="mb-2 block text-[13px] font-medium text-ink">
                Weight (kg)
              </label>
              <input id="bmi-w" type="number" inputMode="decimal" min="0" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} placeholder="68" className={inputClass} />
            </div>
          </>
        ) : (
          <>
            <div>
              <label htmlFor="bmi-h" className="mb-2 block text-[13px] font-medium text-ink">
                Height (inches)
              </label>
              <input id="bmi-h" type="number" inputMode="decimal" min="0" value={heightIn} onChange={(e) => setHeightIn(e.target.value)} placeholder="67" className={inputClass} />
            </div>
            <div>
              <label htmlFor="bmi-w" className="mb-2 block text-[13px] font-medium text-ink">
                Weight (lb)
              </label>
              <input id="bmi-w" type="number" inputMode="decimal" min="0" value={weightLb} onChange={(e) => setWeightLb(e.target.value)} placeholder="150" className={inputClass} />
            </div>
          </>
        )}
      </div>

      {bmi !== null ? (
        <div className="mt-8 rounded-2xl border border-line bg-surface-2 px-5 py-5 text-center">
          <div className="text-[13px] text-ink-4">Your BMI</div>
          <div className="mt-1 text-[32px] font-semibold tabular-nums text-ink">{bmi.toFixed(1)}</div>
          <div className="mt-1 text-[14px] font-medium text-brand-strong">{category(bmi)}</div>
        </div>
      ) : null}
    </div>
  );
};
