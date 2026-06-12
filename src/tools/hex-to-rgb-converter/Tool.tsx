'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'hex-to-rgb-converter';

type Rgb = { r: number; g: number; b: number };

const parseHex = (raw: string): Rgb | null => {
  const value = raw.trim().replace(/^#/u, '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  if (!/^[0-9a-fA-F]{6}$/u.test(full)) {
    return null;
  }
  return {
    r: Number.parseInt(full.slice(0, 2), 16),
    g: Number.parseInt(full.slice(2, 4), 16),
    b: Number.parseInt(full.slice(4, 6), 16),
  };
};

const toHex = (rgb: Rgb): string =>
  `#${[rgb.r, rgb.g, rgb.b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;

const toHsl = (rgb: Rgb): string => {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) {
      h = (g - b) / d + (g < b ? 6 : 0);
    } else if (max === g) {
      h = (b - r) / d + 2;
    } else {
      h = (r - g) / d + 4;
    }
    h /= 6;
  }
  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
};

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

export const HexToRgbConverter = () => {
  const [hex, setHex] = useState('#22c55e');
  const [copied, setCopied] = useState('');

  const rgb = parseHex(hex);
  const normalizedHex = rgb ? toHex(rgb) : '#000000';

  const handleCopy = async (value: string, key: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    await navigator.clipboard.writeText(value);
    setCopied(key);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(''), 2000);
  };

  const outputs: { label: string; value: string }[] = rgb
    ? [
        { label: 'HEX', value: toHex(rgb) },
        { label: 'RGB', value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
        { label: 'HSL', value: toHsl(rgb) },
      ]
    : [];

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <span className="mb-2 block text-[13px] font-medium text-ink">Pick</span>
          <input
            type="color"
            value={normalizedHex}
            onChange={(e) => {
              setHex(e.target.value);
              trackEvent('tool_used', { slug: SLUG, action: 'pick' });
            }}
            className="h-12 w-16 cursor-pointer rounded-xl border border-line bg-surface"
            aria-label="Colour picker"
          />
        </div>
        <div className="flex-1">
          <label htmlFor="hex-in" className="mb-2 block text-[13px] font-medium text-ink">
            HEX value
          </label>
          <input
            id="hex-in"
            type="text"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            placeholder="#22c55e"
            className={`${inputClass} font-mono`}
          />
        </div>
      </div>

      {hex.trim() && !rgb ? (
        <p className="mt-3 text-[12px] text-red-600">Enter a valid 3- or 6-digit hex colour, e.g. #1a2b3c.</p>
      ) : null}

      {rgb ? (
        <>
          <div className="mt-6 h-20 rounded-2xl border border-line" style={{ backgroundColor: toHex(rgb) }} />
          <div className="mt-4 divide-y divide-line border-t border-line">
            {outputs.map((o) => (
              <div key={o.label} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <div className="text-[12px] text-ink-4">{o.label}</div>
                  <div className="font-mono text-[15px] text-ink">{o.value}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(o.value, o.label)}
                  className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-[12px] font-medium text-ink transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
                >
                  {copied === o.label ? 'Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
};
