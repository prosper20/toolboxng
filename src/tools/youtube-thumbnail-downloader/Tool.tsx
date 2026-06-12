'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { downloadBlob } from '@/utils/image';

const SLUG = 'youtube-thumbnail-downloader';

const RES = [
  { key: 'maxresdefault', label: 'HD (1280×720)' },
  { key: 'sddefault', label: 'SD (640×480)' },
  { key: 'hqdefault', label: 'HQ (480×360)' },
  { key: 'mqdefault', label: 'MQ (320×180)' },
];

const extractId = (input: string): string | null => {
  const trimmed = input.trim();
  if (/^[\w-]{11}$/u.test(trimmed)) {
    return trimmed;
  }
  const match = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|v\/|live\/))([\w-]{11})/u);
  return match ? match[1]! : null;
};

export const YoutubeThumbnailDownloader = () => {
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState('');

  const id = extractId(url);
  const showError = url.trim().length > 0 && id === null;

  const download = async (thumbUrl: string, key: string) => {
    setBusy(key);
    trackEvent('tool_used', { slug: SLUG, action: 'download' });
    try {
      const res = await fetch(thumbUrl, { mode: 'cors' });
      const blob = await res.blob();
      downloadBlob(blob, `youtube-${key}.jpg`);
    } catch {
      window.open(thumbUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setBusy('');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="yt-url" className="mb-2 block text-[13px] font-medium text-ink">
        YouTube video URL
      </label>
      <input
        id="yt-url"
        type="url"
        value={url}
        onChange={(e) => {
          setUrl(e.target.value);
          if (e.target.value.length === 1) {
            trackEvent('tool_used', { slug: SLUG, action: 'paste' });
          }
        }}
        placeholder="https://www.youtube.com/watch?v=…"
        className={inputClass}
      />
      {showError ? (
        <p className="mt-2 text-[12px] text-red-600">Couldn't find a video ID. Paste a full YouTube link or the 11-character ID.</p>
      ) : null}

      {id ? (
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {RES.map((r) => {
            const thumb = `https://i.ytimg.com/vi/${id}/${r.key}.jpg`;
            return (
              <div key={r.key} className="overflow-hidden rounded-2xl border border-line">
                {/* oxlint-disable-next-line nextjs/no-img-element */}
                <img src={thumb} alt={`${r.label} thumbnail`} className="aspect-video w-full bg-surface-2 object-cover" loading="lazy" />
                <div className="flex items-center justify-between gap-2 px-4 py-3">
                  <span className="text-[12px] text-ink-4">{r.label}</span>
                  <button
                    type="button"
                    onClick={() => download(thumb, r.key)}
                    disabled={busy === r.key}
                    className="rounded-full bg-brand px-4 py-1.5 text-[12px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong disabled:opacity-50"
                  >
                    {busy === r.key ? 'Saving…' : 'Download'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};
