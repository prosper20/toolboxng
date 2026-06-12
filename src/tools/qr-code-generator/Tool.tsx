'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import type { QrLevel } from '@/utils/qr';
import { downloadDataUrl, downloadSvg, toQrPngDataUrl, toQrSvgString } from '@/utils/qr';

const SLUG = 'qr-code-generator';

const LEVELS: { value: QrLevel; label: string }[] = [
  { value: 'L', label: 'Low (7%)' },
  { value: 'M', label: 'Medium (15%)' },
  { value: 'Q', label: 'Quartile (25%)' },
  { value: 'H', label: 'High (30%)' },
];

export const QrCodeGenerator = () => {
  const [text, setText] = useState('');
  const [level, setLevel] = useState<QrLevel>('M');
  const [png, setPng] = useState('');
  const [svg, setSvg] = useState('');

  const isReady = text.trim().length > 0;

  const handleGenerate = async () => {
    if (!isReady) {
      return;
    }
    const value = text.trim();
    const [pngData, svgData] = await Promise.all([
      toQrPngDataUrl(value, { level }),
      toQrSvgString(value, { level }),
    ]);
    setPng(pngData);
    setSvg(svgData);
    trackEvent('tool_used', { slug: SLUG, action: 'generate' });
  };

  const handleDownloadPng = () => {
    downloadDataUrl(png, 'qr-code.png');
    trackEvent('tool_used', { slug: SLUG, action: 'download_png' });
  };

  const handleDownloadSvg = () => {
    downloadSvg(svg, 'qr-code.svg');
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
        <div>
          <label htmlFor="qr-text" className="mb-2 block text-[13px] font-medium text-ink">
            URL or text
          </label>
          <textarea
            id="qr-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="https://example.com or any text"
            className={`${inputClass} resize-y`}
          />
          <p className="mt-1.5 text-[12px] text-ink-4">
            Works with links, plain text, phone numbers, Wi-Fi credentials, and more.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[220px_1fr] sm:items-end">
          <div>
            <label htmlFor="qr-level" className="mb-2 block text-[13px] font-medium text-ink">
              Error correction
            </label>
            <select
              id="qr-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as QrLevel)}
              className={inputClass}
            >
              {LEVELS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={!isReady}
            className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand disabled:hover:shadow-soft sm:w-fit"
          >
            Generate QR code
          </button>
        </div>
      </form>

      {png ? (
        <div className="mt-8 flex flex-col items-center gap-5 border-t border-line pt-8">
          <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img src={png} alt="Generated QR code" width={240} height={240} className="size-[240px]" />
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
          </div>
        </div>
      ) : null}
    </div>
  );
};
