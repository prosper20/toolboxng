'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { canvasToBlob, downloadBlob, drawToCanvas, formatBytes, loadImageFile } from '@/utils/image';

const SLUG = 'image-converter';

const FORMATS: { label: string; mime: string; ext: string }[] = [
  { label: 'JPG', mime: 'image/jpeg', ext: 'jpg' },
  { label: 'PNG', mime: 'image/png', ext: 'png' },
  { label: 'WebP', mime: 'image/webp', ext: 'webp' },
];

type Result = { url: string; blob: Blob };

export const ImageConverter = () => {
  const [file, setFile] = useState<File | null>(null);
  const [target, setTarget] = useState(FORMATS[0]!);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFile = (next: File | null) => {
    setFile(next);
    setResult(null);
    setError('');
    if (next) {
      trackEvent('tool_used', { slug: SLUG, action: 'upload' });
    }
  };

  const convert = async () => {
    if (!file) {
      return;
    }
    setBusy(true);
    setError('');
    try {
      const img = await loadImageFile(file);
      const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight);
      const blob = await canvasToBlob(canvas, target.mime, target.mime === 'image/png' ? undefined : 0.92);
      setResult({ url: URL.createObjectURL(blob), blob });
      trackEvent('tool_used', { slug: SLUG, action: `to_${target.ext}` });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Conversion failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="iconv-file" className="mb-2 block text-[13px] font-medium text-ink">
        Choose an image
      </label>
      <input
        id="iconv-file"
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        className="block w-full text-[14px] text-ink-3 file:mr-4 file:rounded-full file:border-0 file:bg-brand file:px-5 file:py-2 file:text-[13px] file:font-medium file:text-white hover:file:bg-brand-strong"
      />

      {file ? (
        <>
          <span className="mt-6 mb-2 block text-[13px] font-medium text-ink">Convert to</span>
          <div className="flex gap-2">
            {FORMATS.map((f) => (
              <button
                key={f.ext}
                type="button"
                onClick={() => { setTarget(f); setResult(null); }}
                className={`inline-flex flex-1 items-center justify-center rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-150 ${
                  target.ext === f.ext ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={convert}
            disabled={busy}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? 'Converting…' : `Convert to ${target.label}`}
          </button>
        </>
      ) : null}

      {error ? <p className="mt-4 text-[13px] text-red-600">{error}</p> : null}

      {result ? (
        <div className="mt-8 border-t border-line pt-8">
          <p className="text-[13px] text-ink-4">
            {target.label} · <span className="font-medium text-ink">{formatBytes(result.blob.size)}</span>
          </p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-line">
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img src={result.url} alt="Converted preview" className="mx-auto max-h-[360px] w-auto" />
          </div>
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, `converted.${target.ext}`)}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
          >
            Download
          </button>
        </div>
      ) : null}
    </div>
  );
};
