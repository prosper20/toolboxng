'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { SITE } from '@/utils/site';
import { COUNTRIES } from './countries';

const SLUG = 'whatsapp-link-generator';

const buildLink = (dial: string, phone: string, message: string): string => {
  const digits = `${dial}${phone}`.replace(/\D/gu, '');
  const base = `https://wa.me/${digits}`;
  const trimmed = message.trim();
  if (!trimmed) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(trimmed)}`;
};

const copyToClipboard = async (text: string): Promise<boolean> => {
  if (typeof navigator === 'undefined' || !navigator.clipboard) {
    return false;
  }
  await navigator.clipboard.writeText(text);
  return true;
};

export const WhatsAppLinkGenerator = () => {
  const [dial, setDial] = useState(SITE.defaultCountryDialCode);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const localNumber = phone.replace(/\D/gu, '');
  const link = buildLink(dial, localNumber, message);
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
    trackEvent('tool_used', { slug: SLUG, action: 'open' });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleShare = async () => {
    trackEvent('share_clicked', { slug: SLUG });
    if (typeof navigator !== 'undefined' && navigator.share) {
      await navigator.share({ title: 'WhatsApp chat', text: 'Chat with me on WhatsApp', url: link });
      return;
    }
    await copyToClipboard(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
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
            <label
              htmlFor="wa-country"
              className="mb-2 block text-[13px] font-medium text-ink"
            >
              Country
            </label>
            <select id="wa-country" value={dial} onChange={(e) => setDial(e.target.value)} className={inputClass}>
              {COUNTRIES.map((c) => (
                <option key={`${c.code}-${c.dial}`} value={c.dial}>
                  {c.name} (+{c.dial})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="wa-phone" className="mb-2 block text-[13px] font-medium text-ink">
              Phone number
            </label>
            <input
              id="wa-phone"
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

        <div>
          <label htmlFor="wa-message" className="mb-2 block text-[13px] font-medium text-ink">
            Message <span className="font-normal text-ink-4">(optional)</span>
          </label>
          <textarea
            id="wa-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            placeholder="Hello, I'm interested in…"
            className={`${inputClass} resize-y`}
          />
        </div>

        <div>
          <label htmlFor="wa-link" className="mb-2 block text-[13px] font-medium text-ink">
            Your link
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-3">
            <span
              aria-hidden="true"
              className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
                <path d="M9 13 5 9l1.4-1.4L9 10.2l4.6-4.6L15 7l-6 6Z" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <input
              id="wa-link"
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
            Open WhatsApp
          </button>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!isReady}
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-2.5 text-[14px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? 'Copied' : 'Copy link'}
          </button>
          <button
            type="button"
            onClick={handleShare}
            disabled={!isReady}
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-2.5 text-[14px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Share
          </button>
        </div>
      </form>
    </div>
  );
};
