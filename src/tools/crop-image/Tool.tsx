'use client';

import { useRef, useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { canvasToBlob, downloadBlob, loadImageFile } from '@/utils/image';

const SLUG = 'crop-image';

type Rect = { x: number; y: number; w: number; h: number };
type Result = { url: string; blob: Blob };

const PRESETS: { label: string; ratio: number | null }[] = [
  { label: 'Free', ratio: null },
  { label: '1:1', ratio: 1 },
  { label: '4:3', ratio: 4 / 3 },
  { label: '16:9', ratio: 16 / 9 },
];

const clamp = (n: number, min: number, max: number): number => Math.min(max, Math.max(min, n));

export const CropImage = () => {
  const [src, setSrc] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [sel, setSel] = useState<Rect | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  const handleFile = (next: File | null) => {
    setFile(next);
    setResult(null);
    setSel(null);
    setError('');
    if (next) {
      setSrc(URL.createObjectURL(next));
      trackEvent('tool_used', { slug: SLUG, action: 'upload' });
    }
  };

  const localPoint = (clientX: number, clientY: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) {
      return { x: 0, y: 0, w: 0, h: 0 };
    }
    return {
      x: clamp(clientX - rect.left, 0, rect.width),
      y: clamp(clientY - rect.top, 0, rect.height),
      w: rect.width,
      h: rect.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const p = localPoint(e.clientX, e.clientY);
    dragStart.current = { x: p.x, y: p.y };
    setSel({ x: p.x, y: p.y, w: 0, h: 0 });
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragStart.current) {
      return;
    }
    const p = localPoint(e.clientX, e.clientY);
    const start = dragStart.current;
    setSel({ x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) });
  };

  const onPointerUp = () => {
    dragStart.current = null;
  };

  const applyPreset = (ratio: number | null) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    if (ratio === null) {
      setSel({ x: rect.width * 0.1, y: rect.height * 0.1, w: rect.width * 0.8, h: rect.height * 0.8 });
      return;
    }
    let w = rect.width * 0.9;
    let h = w / ratio;
    if (h > rect.height * 0.9) {
      h = rect.height * 0.9;
      w = h * ratio;
    }
    setSel({ x: (rect.width - w) / 2, y: (rect.height - h) / 2, w, h });
  };

  const crop = async () => {
    if (!file || !sel || !imgRef.current || sel.w < 4 || sel.h < 4) {
      setError('Drag a selection on the image first.');
      return;
    }
    setError('');
    const displayed = imgRef.current.clientWidth;
    const img = await loadImageFile(file);
    const scale = img.naturalWidth / displayed;
    const sx = sel.x * scale;
    const sy = sel.y * scale;
    const sw = sel.w * scale;
    const sh = sel.h * scale;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(sw);
    canvas.height = Math.round(sh);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    }
    const mime = file.type === 'image/png' || file.type === 'image/webp' ? file.type : 'image/jpeg';
    const blob = await canvasToBlob(canvas, mime, 0.92);
    setResult({ url: URL.createObjectURL(blob), blob });
    trackEvent('tool_used', { slug: SLUG, action: 'crop' });
  };

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="crop-file" className="mb-2 block text-[13px] font-medium text-ink">
        Choose an image
      </label>
      <input
        id="crop-file"
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        className="block w-full text-[14px] text-ink-3 file:mr-4 file:rounded-full file:border-0 file:bg-brand file:px-5 file:py-2 file:text-[13px] file:font-medium file:text-white hover:file:bg-brand-strong"
      />

      {src ? (
        <>
          <div className="mt-5 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p.ratio)}
                className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div
            ref={wrapRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            className="relative mt-4 inline-block max-w-full touch-none select-none overflow-hidden rounded-2xl border border-line"
          >
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img ref={imgRef} src={src} alt="Crop source" draggable={false} className="block max-h-[420px] w-auto max-w-full" />
            {sel && sel.w > 0 ? (
              <div
                className="pointer-events-none absolute border-2 border-brand bg-brand/15"
                style={{ left: sel.x, top: sel.y, width: sel.w, height: sel.h }}
              />
            ) : null}
          </div>
          <p className="mt-2 text-[12px] text-ink-4">Drag on the image to select, or pick an aspect ratio above.</p>

          <button
            type="button"
            onClick={crop}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
          >
            Crop image
          </button>
        </>
      ) : null}

      {error ? <p className="mt-4 text-[13px] text-red-600">{error}</p> : null}

      {result ? (
        <div className="mt-8 border-t border-line pt-8">
          <span className="mb-3 block text-[13px] font-medium text-ink">Result</span>
          <div className="overflow-hidden rounded-2xl border border-line">
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img src={result.url} alt="Cropped result" className="mx-auto max-h-[360px] w-auto" />
          </div>
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, 'cropped.jpg')}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
          >
            Download
          </button>
        </div>
      ) : null}
    </div>
  );
};
