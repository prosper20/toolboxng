'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { NETWORK_PREFIXES } from './networks';

const SLUG = 'nigerian-phone-number-formatter';

type Parsed = {
  local: string;
  international: string;
  e164: string;
  network: string;
};

const toNsn = (raw: string): string | null => {
  const digits = raw.replace(/\D/gu, '');
  let nsn = '';
  if (digits.startsWith('234') && digits.length === 13) {
    nsn = digits.slice(3);
  } else if (digits.startsWith('0') && digits.length === 11) {
    nsn = digits.slice(1);
  } else if (digits.length === 10) {
    nsn = digits;
  } else {
    return null;
  }
  return /^[789]\d{9}$/u.test(nsn) ? nsn : null;
};

const parse = (raw: string): Parsed | null => {
  const nsn = toNsn(raw);
  if (nsn === null) {
    return null;
  }
  const a = nsn.slice(0, 3);
  const b = nsn.slice(3, 6);
  const c = nsn.slice(6);
  return {
    local: `0${a} ${b} ${c}`,
    international: `+234 ${a} ${b} ${c}`,
    e164: `+234${nsn}`,
    network: NETWORK_PREFIXES[`0${a}`] ?? 'Unknown / ported',
  };
};

export const NigerianPhoneNumberFormatter = () => {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState('');

  const parsed = parse(input);
  const showError = input.trim().length > 0 && parsed === null;

  const handleCopy = async (value: string, key: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    await navigator.clipboard.writeText(value);
    setCopied(key);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(''), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  const rows: { label: string; value: string; copyable?: boolean }[] = parsed
    ? [
        { label: 'Local format', value: parsed.local, copyable: true },
        { label: 'International', value: parsed.international, copyable: true },
        { label: 'E.164 (for APIs)', value: parsed.e164, copyable: true },
        { label: 'Network', value: parsed.network },
      ]
    : [];

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="ng-phone" className="mb-2 block text-[13px] font-medium text-ink">
        Nigerian phone number
      </label>
      <input
        id="ng-phone"
        type="tel"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          if (e.target.value.length === 1) {
            trackEvent('tool_used', { slug: SLUG, action: 'format' });
          }
        }}
        placeholder="08031234567, +2348031234567, or 8031234567"
        className={inputClass}
      />
      {showError ? (
        <p className="mt-2 text-[12px] text-red-600">
          That doesn't look like a valid Nigerian mobile number. Enter 11 digits (0803…), or with +234.
        </p>
      ) : null}

      {parsed ? (
        <div className="mt-7 divide-y divide-line border-t border-line">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-3 py-3">
              <div>
                <div className="text-[12px] text-ink-4">{r.label}</div>
                <div className="font-mono text-[15px] text-ink">{r.value}</div>
              </div>
              {r.copyable ? (
                <button
                  type="button"
                  onClick={() => handleCopy(r.value.replace(/\s/gu, ''), r.label)}
                  className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-[12px] font-medium text-ink transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
                >
                  {copied === r.label ? 'Copied' : 'Copy'}
                </button>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
