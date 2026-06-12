'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'word-counter';

const LIMITS: { label: string; limit: number }[] = [
  { label: 'X / Twitter post', limit: 280 },
  { label: 'Meta title', limit: 60 },
  { label: 'Meta description', limit: 160 },
  { label: 'WhatsApp status', limit: 700 },
  { label: 'Instagram caption', limit: 2200 },
];

const countWords = (text: string): number => {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/u).length : 0;
};

const countSentences = (text: string): number => (text.match(/[^.!?]+[.!?]+/gu) ?? []).length;

const countParagraphs = (text: string): number =>
  text.split(/\n+/u).filter((p) => p.trim().length > 0).length;

export const WordCounter = () => {
  const [text, setText] = useState('');

  const words = countWords(text);
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/gu, '').length;
  const sentences = countSentences(text);
  const paragraphs = countParagraphs(text);
  const readingMinutes = Math.max(1, Math.round(words / 200));

  const stats: { label: string; value: string }[] = [
    { label: 'Words', value: words.toLocaleString() },
    { label: 'Characters', value: characters.toLocaleString() },
    { label: 'Characters (no spaces)', value: charactersNoSpaces.toLocaleString() },
    { label: 'Sentences', value: sentences.toLocaleString() },
    { label: 'Paragraphs', value: paragraphs.toLocaleString() },
    { label: 'Reading time', value: words ? `${readingMinutes} min` : '0 min' },
  ];

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="wc-text" className="mb-2 block text-[13px] font-medium text-ink">
        Your text
      </label>
      <textarea
        id="wc-text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (e.target.value.length === 1) {
            trackEvent('tool_used', { slug: SLUG, action: 'type' });
          }
        }}
        rows={10}
        placeholder="Start typing or paste your text here…"
        className={`${inputClass} resize-y`}
      />

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-surface-2 px-4 py-3">
            <div className="text-[22px] font-semibold tabular-nums text-ink">{s.value}</div>
            <div className="text-[12px] text-ink-4">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="mb-3 text-[13px] font-medium text-ink">Platform limits</h3>
        <ul className="space-y-2">
          {LIMITS.map((l) => {
            const remaining = l.limit - characters;
            const over = remaining < 0;
            return (
              <li key={l.label} className="flex items-center justify-between gap-3 text-[13px]">
                <span className="text-ink-4">{l.label}</span>
                <span className={`tabular-nums font-medium ${over ? 'text-red-600' : 'text-ink'}`}>
                  {over ? `${Math.abs(remaining).toLocaleString()} over` : `${remaining.toLocaleString()} left`}
                  <span className="text-ink-4"> / {l.limit}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
