'use client';

import { useState } from 'react';
import { COUNTRIES } from '@/tools/whatsapp-link-generator/countries';
import { trackEvent } from '@/utils/analytics';
import { SITE } from '@/utils/site';

const SLUG = 'click-to-call-link-generator';

type Mode = 'call' | 'sms';

const buildLink = (mode: Mode, dial: string, phone: string, body: string): string => {
  const digits = `${dial}${phone}`.replace(/\D/gu, '');
  const target = `+${digits}`;
  if (mode === 'call') {
    return `tel:${target}`;
  }
  const trimmed = body.trim();
  return trimmed ? `sms:${target}?body=${encodeURIComponent(trimmed)}` : `sms:${target}`;
};

const copyToClipboard = async (text: string): Promise<boolean> => {
  if (typeof navigator === 'undefined' || !navigator.clipboard) {
    return false;
  }
  await navigator.clipboard.writeText(text);
  return true;
};

export const ClickToCallLinkGenerator = () => {
  const [mode, setMode] = useState<Mode>('call');
  const [dial, setDial] = useState(SITE.defaultCountryDialCode);
  const [phone, setPhone] = useState('');
  const [body, setBody] = useState('');
  const [copied, setCopied] = useState(false);

  const localNumber = phone.replace(/\D/gu, '');
  const link = buildLink(mode, dial, localNumber, body);
  const isReady = localNumber.length > 0;

  const handleCopy = async () => {
    const ok = await copyToClipboard(link);
    if (ok) {
      setCopied(true);
      trackEvent('copy_clicked', { slug: SLUG });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpen = () => {
    trackEvent('tool_used', { slug: SLUG, action: mode });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  const tabClass = (active: boolean) =>
    `inline-flex items-center justify-center rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-150 ${
      active ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
    }`;

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="mb-6 flex gap-2">
        <button type="button" onClick={() => setMode('call')} className={tabClass(mode === 'call')}>
          Call link
        </button>
        <button type="button" onClick={() => setMode('sms')} className={tabClass(mode === 'sms')}>
          SMS link
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isReady) {
            handleOpen();
          }
        }}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[220px_1fr]">
          <div>
            <label htmlFor="ctc-country" className="mb-2 block text-[13px] font-medium text-ink">
              Country
            </label>
            <select id="ctc-country" value={dial} onChange={(e) => setDial(e.target.value)} className={inputClass}>
              {COUNTRIES.map((c) => (
                <option key={`${c.code}-${c.dial}`} value={c.dial}>
                  {c.name} (+{c.dial})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ctc-phone" className="mb-2 block text-[13px] font-medium text-ink">
              Phone number
            </label>
            <input
              id="ctc-phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="8012345678"
              autoComplete="off"
              className={inputClass}
            />
            <p className="mt-1.5 text-[12px] text-ink-4">Digits only. No spaces or dashes.</p>
          </div>
        </div>

        {mode === 'sms' ? (
          <div>
            <label htmlFor="ctc-body" className="mb-2 block text-[13px] font-medium text-ink">
              Prefilled message <span className="font-normal text-ink-4">(optional)</span>
            </label>
            <textarea
              id="ctc-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              placeholder="Hi, I'd like to know more about…"
              className={`${inputClass} resize-y`}
            />
          </div>
        ) : null}

        <div>
          <label htmlFor="ctc-link" className="mb-2 block text-[13px] font-medium text-ink">
            Your link
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-3">
            <input
              id="ctc-link"
              type="text"
              readOnly
              value={link}
              onFocus={(e) => e.currentTarget.select()}
              className="w-full bg-transparent font-mono text-[13px] text-ink focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={!isReady}
            className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand disabled:hover:shadow-soft"
          >
            {mode === 'call' ? 'Test call' : 'Test SMS'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!isReady}
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-2.5 text-[14px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? 'Copied' : 'Copy link'}
          </button>
        </div>
      </form>
    </div>
  );
};
