'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { canvasToBlob, downloadBlob, drawToCanvas, formatBytes, loadImageFile } from '@/utils/image';

const SLUG = 'image-compressor';

type Mode = 'quality' | 'target';
type Result = { url: string; blob: Blob };

export const ImageCompressor = () => {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<Mode>('quality');
  const [quality, setQuality] = useState(70);
  const [targetKb, setTargetKb] = useState(100);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const reset = () => {
    setResult(null);
    setError('');
  };

  const handleFile = (next: File | null) => {
    setFile(next);
    reset();
    if (next) {
      trackEvent('tool_used', { slug: SLUG, action: 'upload' });
    }
  };

  const compress = async () => {
    if (!file) {
      return;
    }
    setBusy(true);
    setError('');
    try {
      const img = await loadImageFile(file);
      const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight);
      let blob: Blob;
      if (mode === 'quality') {
        blob = await canvasToBlob(canvas, 'image/jpeg', quality / 100);
      } else {
        const target = targetKb * 1024;
        const levels = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
        const candidates = await Promise.all(levels.map((q) => canvasToBlob(canvas, 'image/jpeg', q)));
        const underTarget = candidates.filter((c) => c.size <= target);
        // Highest quality that fits the target, or the smallest if none fit.
        blob = underTarget.length > 0
          ? underTarget.reduce((a, b) => (a.size >= b.size ? a : b))
          : candidates.reduce((a, b) => (a.size <= b.size ? a : b));
      }
      setResult({ url: URL.createObjectURL(blob), blob });
      trackEvent('tool_used', { slug: SLUG, action: 'compress' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };

  const tabClass = (active: boolean) =>
    `inline-flex flex-1 items-center justify-center rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-150 ${
      active ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
    }`;
  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="ic-file" className="mb-2 block text-[13px] font-medium text-ink">
        Choose an image (JPG, PNG, or WebP)
      </label>
      <input
        id="ic-file"
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        className="block w-full text-[14px] text-ink-3 file:mr-4 file:rounded-full file:border-0 file:bg-brand file:px-5 file:py-2 file:text-[13px] file:font-medium file:text-white hover:file:bg-brand-strong"
      />

      {file ? (
        <>
          <p className="mt-3 text-[13px] text-ink-4">
            Original: <span className="font-medium text-ink">{formatBytes(file.size)}</span>
          </p>

          <div className="mt-6 flex gap-2">
            <button type="button" onClick={() => { setMode('quality'); reset(); }} className={tabClass(mode === 'quality')}>
              By quality
            </button>
            <button type="button" onClick={() => { setMode('target'); reset(); }} className={tabClass(mode === 'target')}>
              Target size (KB)
            </button>
          </div>

          {mode === 'quality' ? (
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="ic-quality" className="text-[13px] font-medium text-ink">
                  Quality
                </label>
                <span className="text-[13px] font-semibold tabular-nums text-ink">{quality}%</span>
              </div>
              <input id="ic-quality" type="range" min="10" max="95" value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full accent-brand" />
            </div>
          ) : (
            <div className="mt-5 sm:max-w-xs">
              <label htmlFor="ic-target" className="mb-2 block text-[13px] font-medium text-ink">
                Target size (KB)
              </label>
              <input id="ic-target" type="number" min="5" value={targetKb} onChange={(e) => setTargetKb(Math.max(5, Number(e.target.value) || 5))} className={inputClass} />
            </div>
          )}

          <button
            type="button"
            onClick={compress}
            disabled={busy}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? 'Compressing…' : 'Compress image'}
          </button>
        </>
      ) : null}

      {error ? <p className="mt-4 text-[13px] text-red-600">{error}</p> : null}

      {result ? (
        <div className="mt-8 border-t border-line pt-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
            <span className="text-ink-4">
              New size: <span className="font-semibold text-ink">{formatBytes(result.blob.size)}</span>
            </span>
            {file ? (
              <span className="font-medium text-brand-strong">
                {Math.max(0, Math.round((1 - result.blob.size / file.size) * 100))}% smaller
              </span>
            ) : null}
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-line">
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img src={result.url} alt="Compressed preview" className="mx-auto max-h-[360px] w-auto" />
          </div>
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, 'compressed.jpg')}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
          >
            Download
          </button>
        </div>
      ) : null}
    </div>
  );
};
