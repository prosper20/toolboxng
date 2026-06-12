'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'base64-encode-decode';

type Mode = 'encode' | 'decode';

const encode = (text: string): string => {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
};

type Result = { ok: true; output: string } | { ok: false; error: string };

const decode = (text: string): Result => {
  try {
    const binary = atob(text.trim());
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return { ok: true, output: new TextDecoder().decode(bytes) };
  } catch {
    return { ok: false, error: 'Not valid Base64 - check for stray characters or padding.' };
  }
};

export const Base64EncodeDecode = () => {
  const [mode, setMode] = useState<Mode>('encode');
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const result: Result = mode === 'encode' ? { ok: true, output: input ? encode(input) : '' } : decode(input);
  const output = result.ok ? result.output : '';

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || !output) {
      return;
    }
    await navigator.clipboard.writeText(output);
    setCopied(true);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 font-mono text-[13px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  const tabClass = (active: boolean) =>
    `inline-flex flex-1 items-center justify-center rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-150 ${
      active ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
    }`;

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="mb-6 flex gap-2">
        <button
          type="button"
          onClick={() => {
            setMode('encode');
            trackEvent('tool_used', { slug: SLUG, action: 'encode' });
          }}
          className={tabClass(mode === 'encode')}
        >
          Encode
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('decode');
            trackEvent('tool_used', { slug: SLUG, action: 'decode' });
          }}
          className={tabClass(mode === 'decode')}
        >
          Decode
        </button>
      </div>

      <label htmlFor="b64-in" className="mb-2 block text-[13px] font-medium text-ink">
        {mode === 'encode' ? 'Text to encode' : 'Base64 to decode'}
      </label>
      <textarea
        id="b64-in"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={5}
        spellCheck={false}
        placeholder={mode === 'encode' ? 'Hello, world!' : 'SGVsbG8sIHdvcmxkIQ=='}
        className={`${inputClass} resize-y`}
      />

      <div className="mt-5 mb-2 flex items-center justify-between">
        <label htmlFor="b64-out" className="block text-[13px] font-medium text-ink">
          Result
        </label>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!output}
          className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <textarea
        id="b64-out"
        readOnly
        value={output}
        rows={5}
        spellCheck={false}
        placeholder="Result appears here…"
        className={`${inputClass} resize-y bg-surface-2`}
      />

      {result.ok ? null : (
        <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          {result.error}
        </p>
      )}
    </div>
  );
};
