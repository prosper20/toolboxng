'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'unix-timestamp-converter';

const toDate = (raw: string): Date | null => {
  const trimmed = raw.trim();
  if (trimmed === '' || !/^\d+$/u.test(trimmed)) {
    return null;
  }
  const n = Number(trimmed);
  // 13+ digits is milliseconds; otherwise treat as seconds.
  const ms = trimmed.length >= 13 ? n : n * 1000;
  const date = new Date(ms);
  return Number.isNaN(date.getTime()) ? null : date;
};

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

export const UnixTimestampConverter = () => {
  const [ts, setTs] = useState('');
  const [dateStr, setDateStr] = useState('');

  const date = toDate(ts);

  const fromDate = dateStr ? new Date(dateStr) : null;
  const fromDateValid = fromDate !== null && !Number.isNaN(fromDate.getTime());
  const seconds = fromDateValid ? Math.floor(fromDate.getTime() / 1000) : null;

  const handleNow = () => {
    setTs(String(Math.floor(Date.now() / 1000)));
    trackEvent('tool_used', { slug: SLUG, action: 'now' });
  };

  const rows: { label: string; value: string }[] = date
    ? [
        { label: 'Local time', value: date.toLocaleString() },
        { label: 'UTC', value: date.toUTCString() },
        { label: 'ISO 8601', value: date.toISOString() },
      ]
    : [];

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-7">
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="ts-in" className="block text-[13px] font-medium text-ink">
            Unix timestamp → date
          </label>
          <button
            type="button"
            onClick={handleNow}
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1 text-[12px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
          >
            Use now
          </button>
        </div>
        <input
          id="ts-in"
          type="text"
          inputMode="numeric"
          value={ts}
          onChange={(e) => setTs(e.target.value)}
          placeholder="1750000000"
          className={`${inputClass} font-mono`}
        />
        <p className="mt-1.5 text-[12px] text-ink-4">Seconds or milliseconds - auto-detected.</p>
        {rows.length > 0 ? (
          <div className="mt-4 divide-y divide-line border-t border-line">
            {rows.map((r) => (
              <div key={r.label} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <span className="text-[13px] text-ink-4">{r.label}</span>
                <span className="font-mono text-[13px] text-ink">{r.value}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-7">
        <label htmlFor="date-in" className="mb-2 block text-[13px] font-medium text-ink">
          Date → Unix timestamp
        </label>
        <input
          id="date-in"
          type="datetime-local"
          value={dateStr}
          onChange={(e) => setDateStr(e.target.value)}
          className={inputClass}
        />
        {seconds !== null ? (
          <div className="mt-4 divide-y divide-line border-t border-line">
            <div className="flex items-center justify-between py-2.5">
              <span className="text-[13px] text-ink-4">Seconds</span>
              <span className="font-mono text-[13px] text-ink">{seconds}</span>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <span className="text-[13px] text-ink-4">Milliseconds</span>
              <span className="font-mono text-[13px] text-ink">{seconds * 1000}</span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
