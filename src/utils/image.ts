/**
 * Shared client-side image helpers for the media tools (compress, resize,
 * convert, crop). All processing runs in the browser via the Canvas API — the
 * image bytes never leave the device.
 */

/** Loads a File/Blob into a decoded HTMLImageElement. */
export const loadImageFile = (file: Blob): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.addEventListener('load', () => {
      URL.revokeObjectURL(url);
      resolve(img);
    });
    img.addEventListener('error', () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read this image. Try a JPG, PNG, or WebP file.'));
    });
    img.src = url;
  });

/** Encodes a canvas to a Blob of the given MIME type and quality (0–1). */
export const canvasToBlob = (canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> =>
  new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Encoding failed.'));
        }
      },
      mime,
      quality,
    );
  });

/** Draws an image (optionally resized) onto a fresh canvas and returns it. */
export const drawToCanvas = (img: HTMLImageElement, width: number, height: number): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }
  return canvas;
};

/** Wraps raw bytes in a Blob via a fresh ArrayBuffer (avoids SharedArrayBuffer typing issues). */
export const bytesToBlob = (bytes: Uint8Array, type: string): Blob => {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return new Blob([buffer], { type });
};

/** Triggers a browser download of a Blob. */
export const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
};

/** Formats a byte count as a human-readable size (e.g. "1.2 MB"). */
export const formatBytes = (bytes: number): string => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};
