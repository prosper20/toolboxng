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

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isReady) {
            handleOpen();
          }
        }}
        className="space-y-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[200px_1fr]">
          <div>
            <label htmlFor="wa-country" className="mb-1 block text-sm font-medium text-neutral-900">
              Country
            </label>
            <select
              id="wa-country"
              value={dial}
              onChange={(e) => setDial(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
            >
              {COUNTRIES.map((c) => (
                <option key={`${c.code}-${c.dial}`} value={c.dial}>
                  {c.name} (+{c.dial})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="wa-phone" className="mb-1 block text-sm font-medium text-neutral-900">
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
              className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
            />
            <p className="mt-1 text-xs text-neutral-500">Digits only. No spaces or dashes.</p>
          </div>
        </div>

        <div>
          <label htmlFor="wa-message" className="mb-1 block text-sm font-medium text-neutral-900">
            Message (optional)
          </label>
          <textarea
            id="wa-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            placeholder="Hello, I'm interested in…"
            className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
          />
        </div>

        <div>
          <label htmlFor="wa-link" className="mb-1 block text-sm font-medium text-neutral-900">
            Your link
          </label>
          <input
            id="wa-link"
            type="text"
            readOnly
            value={link}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2 font-mono text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!isReady}
            className="inline-flex items-center justify-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:border-neutral-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? 'Copied!' : 'Copy link'}
          </button>
          <button
            type="submit"
            disabled={!isReady}
            className="inline-flex items-center justify-center rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Open WhatsApp
          </button>
          <button
            type="button"
            onClick={handleShare}
            disabled={!isReady}
            className="inline-flex items-center justify-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:border-neutral-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Share
          </button>
        </div>
      </form>
    </div>
  );
};
