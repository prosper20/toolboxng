'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { downloadDataUrl, downloadSvg, toQrPngDataUrl, toQrSvgString } from '@/utils/qr';

const SLUG = 'vcard-qr-code-generator';

type Fields = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  org: string;
  title: string;
  url: string;
};

const buildVCard = (f: Fields): string => {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${f.lastName};${f.firstName};;;`,
    `FN:${`${f.firstName} ${f.lastName}`.trim()}`,
  ];
  if (f.org) {
    lines.push(`ORG:${f.org}`);
  }
  if (f.title) {
    lines.push(`TITLE:${f.title}`);
  }
  if (f.phone) {
    lines.push(`TEL;TYPE=CELL:${f.phone}`);
  }
  if (f.email) {
    lines.push(`EMAIL:${f.email}`);
  }
  if (f.url) {
    lines.push(`URL:${f.url}`);
  }
  lines.push('END:VCARD');
  return lines.join('\n');
};

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

export const VcardQrCodeGenerator = () => {
  const [fields, setFields] = useState<Fields>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    org: '',
    title: '',
    url: '',
  });
  const [png, setPng] = useState('');
  const [svg, setSvg] = useState('');

  const isReady = fields.firstName.trim().length > 0 || fields.lastName.trim().length > 0;

  const set = (key: keyof Fields) => (value: string) => setFields((prev) => ({ ...prev, [key]: value }));

  const handleGenerate = async () => {
    if (!isReady) {
      return;
    }
    const vcard = buildVCard(fields);
    const [pngData, svgData] = await Promise.all([
      toQrPngDataUrl(vcard, { level: 'M' }),
      toQrSvgString(vcard, { level: 'M' }),
    ]);
    setPng(pngData);
    setSvg(svgData);
    trackEvent('tool_used', { slug: SLUG, action: 'generate' });
  };

  const handleDownloadPng = () => {
    downloadDataUrl(png, 'contact-qr-code.png');
    trackEvent('tool_used', { slug: SLUG, action: 'download_png' });
  };

  const handleDownloadSvg = () => {
    downloadSvg(svg, 'contact-qr-code.svg');
    trackEvent('tool_used', { slug: SLUG, action: 'download_svg' });
  };

  const inputs: { key: keyof Fields; label: string; placeholder: string; type?: string }[] = [
    { key: 'firstName', label: 'First name', placeholder: 'Ada' },
    { key: 'lastName', label: 'Last name', placeholder: 'Okafor' },
    { key: 'phone', label: 'Phone', placeholder: '+2348031234567', type: 'tel' },
    { key: 'email', label: 'Email', placeholder: 'ada@example.com', type: 'email' },
    { key: 'org', label: 'Company', placeholder: 'Acme Ltd' },
    { key: 'title', label: 'Job title', placeholder: 'Marketing Lead' },
    { key: 'url', label: 'Website', placeholder: 'https://example.com', type: 'url' },
  ];

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleGenerate();
        }}
        className="space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {inputs.map((field) => (
            <div key={field.key} className={field.key === 'url' ? 'sm:col-span-2' : undefined}>
              <label htmlFor={`vc-${field.key}`} className="mb-2 block text-[13px] font-medium text-ink">
                {field.label}
              </label>
              <input
                id={`vc-${field.key}`}
                type={field.type ?? 'text'}
                value={fields[field.key]}
                onChange={(e) => set(field.key)(e.target.value)}
                placeholder={field.placeholder}
                autoComplete="off"
                className={inputClass}
              />
            </div>
          ))}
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
            <img src={png} alt="Contact card QR code" width={240} height={240} className="size-[240px]" />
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
