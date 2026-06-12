'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'age-calculator';

const MS_PER_DAY = 86_400_000;

const parseLocalDate = (value: string): Date | null => {
  const parts = value.split('-').map(Number);
  const [y, m, d] = parts;
  if (!y || !m || !d) {
    return null;
  }
  return new Date(y, m - 1, d);
};

type Age = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  nextBirthdayInDays: number;
};

const calcAge = (birth: Date, now: Date): Age => {
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  let days = now.getDate() - birth.getDate();
  if (days < 0) {
    months -= 1;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  const totalDays = Math.floor((now.getTime() - birth.getTime()) / MS_PER_DAY);

  let next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
  if (next.getTime() < now.getTime()) {
    next = new Date(now.getFullYear() + 1, birth.getMonth(), birth.getDate());
  }
  const nextBirthdayInDays = Math.ceil((next.getTime() - now.getTime()) / MS_PER_DAY);

  return { years, months, days, totalDays, nextBirthdayInDays };
};

export const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState('');

  const birth = parseLocalDate(birthDate);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const valid = birth !== null && birth.getTime() <= today.getTime();
  const age = valid ? calcAge(birth, today) : null;

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="sm:max-w-xs">
        <label htmlFor="age-dob" className="mb-2 block text-[13px] font-medium text-ink">
          Date of birth
        </label>
        <input
          id="age-dob"
          type="date"
          value={birthDate}
          max={`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`}
          onChange={(e) => {
            setBirthDate(e.target.value);
            trackEvent('tool_used', { slug: SLUG, action: 'calculate' });
          }}
          className={inputClass}
        />
        {birthDate && !valid ? (
          <p className="mt-1.5 text-[12px] text-red-600">Please pick a date in the past.</p>
        ) : null}
      </div>

      {age ? (
        <div className="mt-8 border-t border-line pt-8">
          <div className="rounded-2xl border border-line bg-surface-2 px-5 py-5 text-center">
            <div className="text-[13px] text-ink-4">Your age</div>
            <div className="mt-1 text-[28px] font-semibold text-ink">
              {age.years} <span className="text-[16px] font-normal text-ink-4">years</span> {age.months}{' '}
              <span className="text-[16px] font-normal text-ink-4">months</span> {age.days}{' '}
              <span className="text-[16px] font-normal text-ink-4">days</span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface-2 px-4 py-3">
              <div className="text-[22px] font-semibold tabular-nums text-ink">{age.totalDays.toLocaleString()}</div>
              <div className="text-[12px] text-ink-4">Days lived</div>
            </div>
            <div className="rounded-2xl border border-line bg-surface-2 px-4 py-3">
              <div className="text-[22px] font-semibold tabular-nums text-ink">
                {age.nextBirthdayInDays === 0 ? '🎉 Today!' : age.nextBirthdayInDays.toLocaleString()}
              </div>
              <div className="text-[12px] text-ink-4">
                {age.nextBirthdayInDays === 0 ? 'Happy birthday' : 'Days to next birthday'}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
