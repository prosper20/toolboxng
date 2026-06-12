'use client';

import { PDFDocument } from 'pdf-lib';
import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import { bytesToBlob, downloadBlob } from '@/utils/image';

const SLUG = 'merge-pdf';

export const MergePdf = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const merge = async () => {
    if (files.length < 2) {
      setError('Choose at least two PDF files to merge.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const out = await PDFDocument.create();
      const docs = await Promise.all(files.map(async (f) => PDFDocument.load(await f.arrayBuffer())));
      const copied = await Promise.all(docs.map((d) => out.copyPages(d, d.getPageIndices())));
      for (const pages of copied) {
        for (const page of pages) {
          out.addPage(page);
        }
      }
      const bytes = await out.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'merged.pdf');
      trackEvent('tool_used', { slug: SLUG, action: 'merge' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not merge these PDFs. Make sure they are valid, unlocked files.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="merge-file" className="mb-2 block text-[13px] font-medium text-ink">
        Choose PDF files
      </label>
      <input
        id="merge-file"
        type="file"
        accept="application/pdf"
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
          <p className="mt-3 text-[12px] text-ink-4">PDFs are joined in the order shown above.</p>
          <button
            type="button"
            onClick={merge}
            disabled={busy}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? 'Merging…' : `Merge ${files.length} PDF${files.length > 1 ? 's' : ''}`}
          </button>
        </>
      ) : null}

      {error ? <p className="mt-4 text-[13px] text-red-600">{error}</p> : null}
    </div>
  );
};
