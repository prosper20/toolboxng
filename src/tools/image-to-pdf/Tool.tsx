'use client';

import { PDFDocument } from 'pdf-lib';
import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { bytesToBlob, canvasToBlob, downloadBlob, drawToCanvas, loadImageFile } from '@/utils/image';

const SLUG = 'image-to-pdf';

type Embed = { kind: 'jpg' | 'png'; bytes: Uint8Array };

const prepare = async (file: File): Promise<Embed> => {
  if (file.type === 'image/jpeg') {
    return { kind: 'jpg', bytes: new Uint8Array(await file.arrayBuffer()) };
  }
  if (file.type === 'image/png') {
    return { kind: 'png', bytes: new Uint8Array(await file.arrayBuffer()) };
  }
  // WebP and others: re-encode to JPEG via canvas first.
  const img = await loadImageFile(file);
  const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight);
  const blob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
  return { kind: 'jpg', bytes: new Uint8Array(await blob.arrayBuffer()) };
};

export const ImageToPdf = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const convert = async () => {
    if (files.length === 0) {
      return;
    }
    setBusy(true);
    setError('');
    try {
      const pdf = await PDFDocument.create();
      const inputs = await Promise.all(files.map(prepare));
      const images = await Promise.all(inputs.map((i) => (i.kind === 'jpg' ? pdf.embedJpg(i.bytes) : pdf.embedPng(i.bytes))));
      for (const img of images) {
        const page = pdf.addPage([img.width, img.height]);
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
      }
      const bytes = await pdf.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'images.pdf');
      trackEvent('tool_used', { slug: SLUG, action: 'convert' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not create the PDF.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="i2p-file" className="mb-2 block text-[13px] font-medium text-ink">
        Choose one or more images
      </label>
      <input
        id="i2p-file"
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          setFiles(Array.from(e.target.files ?? []));
          setError('');
        }}
        className="block w-full text-[14px] text-ink-3 file:mr-4 file:rounded-full file:border-0 file:bg-brand file:px-5 file:py-2 file:text-[13px] file:font-medium file:text-white hover:file:bg-brand-strong"
      />

      {files.length > 0 ? (
        <>
          <ul className="mt-4 space-y-1.5">
            {files.map((f, i) => (
              <li key={`${i}-${f.name}`} className="flex items-center gap-2 text-[13px] text-ink-3">
                <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-2 text-[11px] tabular-nums text-ink-4">
                  {i + 1}
                </span>
                {f.name}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-ink-4">Each image becomes one page, in the order shown.</p>
          <button
            type="button"
            onClick={convert}
            disabled={busy}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? 'Building PDF…' : `Create PDF (${files.length} page${files.length > 1 ? 's' : ''})`}
          </button>
        </>
      ) : null}

      {error ? <p className="mt-4 text-[13px] text-red-600">{error}</p> : null}
    </div>
  );
};
