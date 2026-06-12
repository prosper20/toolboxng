'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { downloadBlob } from '@/utils/image';

const SLUG = 'online-notepad';
const KEY = 'toolboxng:notepad';

const countWords = (text: string): number => {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/u).length : 0;
};

export const OnlineNotepad = () => {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);

  // Load any previously saved note once on mount (localStorage is client-only,
  // so this must run in an effect to avoid a hydration mismatch).
  useEffect(() => {
    const stored = localStorage.getItem(KEY);
    if (stored) {
      setText(stored);
    }
  }, []);

  const handleChange = (value: string) => {
    setText(value);
    localStorage.setItem(KEY, value);
    setSaved(true);
  };

  const clear = () => {
    setText('');
    localStorage.removeItem(KEY);
    setSaved(false);
  };

  const download = () => {
    downloadBlob(new Blob([text], { type: 'text/plain' }), 'note.txt');
    trackEvent('tool_used', { slug: SLUG, action: 'download' });
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] leading-relaxed text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[13px] font-medium text-ink">Your notes</span>
        <span className="text-[12px] text-ink-4">{saved ? 'Saved to this browser' : 'Autosaves as you type'}</span>
      </div>
      <textarea
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        rows={14}
        placeholder="Start typing… your note is saved automatically in this browser."
        className={`${inputClass} resize-y`}
      />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[12px] text-ink-4 tabular-nums">
          {countWords(text)} words · {text.length} characters
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={download}
            disabled={!text}
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Download .txt
          </button>
          <button
            type="button"
            onClick={clear}
            disabled={!text}
            className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};
