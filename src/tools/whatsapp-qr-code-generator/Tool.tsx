'use client';

import { useState } from 'react';
import { COUNTRIES } from '@/tools/whatsapp-link-generator/countries';
import { trackEvent } from '@/utils/analytics';
import { downloadDataUrl, downloadSvg, toQrPngDataUrl, toQrSvgString } from '@/utils/qr';
import { SITE } from '@/utils/site';

const SLUG = 'whatsapp-qr-code-generator';

const buildLink = (dial: string, phone: string, message: string): string => {
  const digits = `${dial}${phone}`.replace(/\D/gu, '');
  const base = `https://wa.me/${digits}`;
  const trimmed = message.trim();
  return trimmed ? `${base}?text=${encodeURIComponent(trimmed)}` : base;
};

const copyToClipboard = async (text: string): Promise<boolean> => {
  if (typeof navigator === 'undefined' || !navigator.clipboard) {
    return false;
  }
  await navigator.clipboard.writeText(text);
  return true;
};

export const WhatsAppQrCodeGenerator = () => {
  const [dial, setDial] = useState(SITE.defaultCountryDialCode);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [png, setPng] = useState('');
  const [svg, setSvg] = useState('');
  const [copied, setCopied] = useState(false);

  const localNumber = phone.replace(/\D/gu, '');
  const link = buildLink(dial, localNumber, message);
  const isReady = localNumber.length > 0;

  const handleGenerate = async () => {
    if (!isReady) {
      return;
    }
    const [pngData, svgData] = await Promise.all([
      toQrPngDataUrl(link, { level: 'M' }),
      toQrSvgString(link, { level: 'M' }),
    ]);
    setPng(pngData);
    setSvg(svgData);
    trackEvent('tool_used', { slug: SLUG, action: 'generate' });
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(link);
    if (ok) {
      setCopied(true);
      trackEvent('copy_clicked', { slug: SLUG });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadPng = () => {
    downloadDataUrl(png, 'whatsapp-qr-code.png');
    trackEvent('tool_used', { slug: SLUG, action: 'download_png' });
  };

  const handleDownloadSvg = () => {
    downloadSvg(svg, 'whatsapp-qr-code.svg');
    trackEvent('tool_used', { slug: SLUG, action: 'download_svg' });
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleGenerate();
        }}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[220px_1fr]">
          <div>
            <label htmlFor="waqr-country" className="mb-2 block text-[13px] font-medium text-ink">
              Country
            </label>
            <select id="waqr-country" value={dial} onChange={(e) => setDial(e.target.value)} className={inputClass}>
              {COUNTRIES.map((c) => (
                <option key={`${c.code}-${c.dial}`} value={c.dial}>
                  {c.name} (+{c.dial})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="waqr-phone" className="mb-2 block text-[13px] font-medium text-ink">
              Phone number
            </label>
            <input
              id="waqr-phone"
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
          <label htmlFor="waqr-message" className="mb-2 block text-[13px] font-medium text-ink">
            Message <span className="font-normal text-ink-4">(optional)</span>
          </label>
          <textarea
            id="waqr-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            placeholder="Hello, I'm interested in…"
            className={`${inputClass} resize-y`}
          />
        </div>

        <button
          type="submit"
          disabled={!isReady}
          className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand disabled:hover:shadow-soft"
        >
          Generate QR code
        </button>
      </form>

      {png ? (
        <div className="mt-8 flex flex-col items-center gap-5 border-t border-line pt-8">
          <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img src={png} alt="WhatsApp chat QR code" width={240} height={240} className="size-[240px]" />
          </div>
          <div className="flex w-full max-w-md items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-3">
            <input
              type="text"
              readOnly
              value={link}
              onFocus={(e) => e.currentTarget.select()}
              className="w-full bg-transparent font-mono text-[13px] text-ink focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
            >
              Download PNG
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-2.5 text-[14px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
            >
              Download SVG
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-2.5 text-[14px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
            >
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};
