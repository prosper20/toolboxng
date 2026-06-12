'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'uuid-generator';

const COUNTS = [1, 5, 10, 25];

export const UuidGenerator = () => {
  const [count, setCount] = useState(1);
  const [uuids, setUuids] = useState<string[]>([]);
  const [copied, setCopied] = useState('');

  const handleGenerate = () => {
    setUuids(Array.from({ length: count }, () => crypto.randomUUID()));
    trackEvent('tool_used', { slug: SLUG, action: 'generate' });
  };

  const handleCopy = async (value: string, key: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    await navigator.clipboard.writeText(value);
    setCopied(key);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <span className="mb-2 block text-[13px] font-medium text-ink">How many?</span>
          <div className="flex gap-2">
            {COUNTS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setCount(n)}
                className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-150 ${
                  count === n ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
        >
          Generate
        </button>
      </div>

      {uuids.length > 0 ? (
        <div className="mt-7 space-y-2">
          {uuids.map((id, i) => {
            const key = `${i}-${id}`;
            return (
              <div key={key} className="flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-2.5">
                <code className="w-full overflow-x-auto font-mono text-[13px] text-ink">{id}</code>
                <button
                  type="button"
                  onClick={() => handleCopy(id, key)}
                  className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-[12px] font-medium text-ink transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
                >
                  {copied === key ? 'Copied' : 'Copy'}
                </button>
              </div>
            );
          })}
          {uuids.length > 1 ? (
            <button
              type="button"
              onClick={() => handleCopy(uuids.join('\n'), 'all')}
              className="mt-2 inline-flex items-center justify-center rounded-full border border-line bg-surface px-5 py-2 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
            >
              {copied === 'all' ? 'Copied all' : 'Copy all'}
            </button>
          ) : null}
        </div>
      ) : (
        <p className="mt-7 text-[13px] text-ink-4">Click Generate to create version 4 UUIDs.</p>
      )}
    </div>
  );
};
