'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'lorem-ipsum-generator';

const WORDS =
  'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(
    ' ',
  );

type Mode = 'paragraphs' | 'sentences' | 'words';

const pick = (max: number): number => Math.floor(Math.random() * max);

const makeSentence = (): string => {
  const length = 6 + pick(8);
  const words = Array.from({ length }, () => WORDS[pick(WORDS.length)]);
  const sentence = words.join(' ');
  return `${sentence.charAt(0).toUpperCase()}${sentence.slice(1)}.`;
};

const generate = (mode: Mode, count: number): string => {
  if (mode === 'words') {
    const words = Array.from({ length: count }, () => WORDS[pick(WORDS.length)]);
    const joined = words.join(' ');
    return `${joined.charAt(0).toUpperCase()}${joined.slice(1)}`;
  }
  if (mode === 'sentences') {
    return Array.from({ length: count }, makeSentence).join(' ');
  }
  return Array.from({ length: count }, () => {
    const sentences = 4 + pick(4);
    return Array.from({ length: sentences }, makeSentence).join(' ');
  }).join('\n\n');
};

export const LoremIpsumGenerator = () => {
  const [mode, setMode] = useState<Mode>('paragraphs');
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setOutput(generate(mode, count));
    trackEvent('tool_used', { slug: SLUG, action: mode });
  };

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !output) {
      return;
    }
    await navigator.clipboard.writeText(output);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const modes: Mode[] = ['paragraphs', 'sentences', 'words'];
  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <span className="mb-2 block text-[13px] font-medium text-ink">Type</span>
          <div className="flex gap-2">
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[13px] font-medium capitalize transition-all duration-150 ${
                  mode === m ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div className="w-24">
          <label htmlFor="lorem-count" className="mb-2 block text-[13px] font-medium text-ink">
            How many
          </label>
          <input
            id="lorem-count"
            type="number"
            min="1"
            max="50"
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
            className={inputClass}
          />
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
        >
          Generate
        </button>
      </div>

      {output ? (
        <div className="mt-7">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-medium text-ink">Output</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="space-y-3 rounded-xl border border-line bg-surface-2 px-4 py-3 text-[14px] leading-relaxed text-ink">
            {output.split('\n\n').map((para, i) => (
              <p key={`${i}-${para.slice(0, 8)}`}>{para}</p>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};
