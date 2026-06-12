'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { canvasToBlob, downloadBlob, drawToCanvas, formatBytes, loadImageFile } from '@/utils/image';

const SLUG = 'image-resizer';

type Meta = { width: number; height: number; ratio: number; mime: string };
type Result = { url: string; blob: Blob; width: number; height: number };

const outputMime = (type: string): string => (type === 'image/png' || type === 'image/webp' ? type : 'image/jpeg');
const extFor = (mime: string): string => {
  if (mime === 'image/png') {
    return 'png';
  }
  if (mime === 'image/webp') {
    return 'webp';
  }
  return 'jpg';
};

export const ImageResizer = () => {
  const [file, setFile] = useState<File | null>(null);
  const [meta, setMeta] = useState<Meta | null>(null);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [lock, setLock] = useState(true);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (next: File | null) => {
    setFile(next);
    setResult(null);
    setError('');
    setMeta(null);
    if (!next) {
      return;
    }
    try {
      const img = await loadImageFile(next);
      setMeta({ width: img.naturalWidth, height: img.naturalHeight, ratio: img.naturalWidth / img.naturalHeight, mime: outputMime(next.type) });
      setWidth(String(img.naturalWidth));
      setHeight(String(img.naturalHeight));
      trackEvent('tool_used', { slug: SLUG, action: 'upload' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not read image.');
    }
  };

  const onWidth = (value: string) => {
    setWidth(value);
    if (lock && meta && value !== '') {
      setHeight(String(Math.round(Number(value) / meta.ratio)));
    }
  };
  const onHeight = (value: string) => {
    setHeight(value);
    if (lock && meta && value !== '') {
      setWidth(String(Math.round(Number(value) * meta.ratio)));
    }
  };

  const resize = async () => {
    if (!file || !meta) {
      return;
    }
    const w = Number(width);
    const h = Number(height);
    if (!(w > 0) || !(h > 0)) {
      setError('Enter a valid width and height.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const img = await loadImageFile(file);
      const canvas = drawToCanvas(img, w, h);
      const blob = await canvasToBlob(canvas, meta.mime, 0.92);
      setResult({ url: URL.createObjectURL(blob), blob, width: w, height: h });
      trackEvent('tool_used', { slug: SLUG, action: 'resize' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Resize failed.');
    } finally {
      setBusy(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="ir-file" className="mb-2 block text-[13px] font-medium text-ink">
        Choose an image
      </label>
      <input
        id="ir-file"
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        className="block w-full text-[14px] text-ink-3 file:mr-4 file:rounded-full file:border-0 file:bg-brand file:px-5 file:py-2 file:text-[13px] file:font-medium file:text-white hover:file:bg-brand-strong"
      />

      {meta ? (
        <>
          <p className="mt-3 text-[13px] text-ink-4">
            Original: <span className="font-medium text-ink">{meta.width} × {meta.height}px</span>
          </p>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="ir-w" className="mb-2 block text-[13px] font-medium text-ink">
                Width (px)
              </label>
              <input id="ir-w" type="number" min="1" value={width} onChange={(e) => onWidth(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="ir-h" className="mb-2 block text-[13px] font-medium text-ink">
                Height (px)
              </label>
              <input id="ir-h" type="number" min="1" value={height} onChange={(e) => onHeight(e.target.value)} className={inputClass} />
            </div>
          </div>
          <label className="mt-4 flex items-center gap-2 text-[14px] text-ink">
            <input type="checkbox" checked={lock} onChange={(e) => setLock(e.target.checked)} className="size-4 accent-brand" />
            Lock aspect ratio
          </label>
          <button
            type="button"
            onClick={resize}
            disabled={busy}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? 'Resizing…' : 'Resize image'}
          </button>
        </>
      ) : null}

      {error ? <p className="mt-4 text-[13px] text-red-600">{error}</p> : null}

      {result && meta ? (
        <div className="mt-8 border-t border-line pt-8">
          <p className="text-[13px] text-ink-4">
            {result.width} × {result.height}px · <span className="font-medium text-ink">{formatBytes(result.blob.size)}</span>
          </p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-line">
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img src={result.url} alt="Resized preview" className="mx-auto max-h-[360px] w-auto" />
          </div>
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, `resized.${extFor(meta.mime)}`)}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
          >
            Download
          </button>
        </div>
      ) : null}
    </div>
  );
};
