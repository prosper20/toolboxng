'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { fancyStyles } from './styles';

const SLUG = 'fancy-text-generator';

export const FancyTextGenerator = () => {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState('');

  const styles = fancyStyles(text || 'Type something');

  const handleCopy = async (value: string, name: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    await navigator.clipboard.writeText(value);
    setCopied(name);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(''), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="fancy-in" className="mb-2 block text-[13px] font-medium text-ink">
        Your text
      </label>
      <input
        id="fancy-in"
        type="text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (e.target.value.length === 1) {
            trackEvent('tool_used', { slug: SLUG, action: 'generate' });
          }
        }}
        placeholder="Type something…"
        className={inputClass}
      />

      <div className="mt-6 space-y-2">
        {styles.map((s) => (
          <div key={s.name} className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-4 py-2.5">
            <span className="w-full overflow-x-auto whitespace-nowrap text-[16px] text-ink">{s.value}</span>
            <button
              type="button"
              onClick={() => handleCopy(s.value, s.name)}
              className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-[12px] font-medium text-ink transition-all duration-150 hover:border-line-strong hover:bg-surface"
            >
              {copied === s.name ? 'Copied' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
