import QRCode from 'qrcode';

/**
 * Shared QR-code helpers used by the QR tools (WhatsApp QR, generic QR, future
 * vCard QR). Encoding runs entirely client-side via the `qrcode` library - no
 * network calls - so the encoded data never leaves the browser.
 */

/** QR error-correction level. Higher levels survive more damage but pack less data. */
export type QrLevel = 'L' | 'M' | 'Q' | 'H';

type QrOptions = {
  /** PNG pixel width (square). Ignored for SVG. */
  size?: number;
  margin?: number;
  level?: QrLevel;
  dark?: string;
  light?: string;
};

/** Encodes `text` as a PNG data URL suitable for an <img> src or download. */
export const toQrPngDataUrl = (text: string, options?: QrOptions) =>
  QRCode.toDataURL(text, {
    width: options?.size ?? 512,
    margin: options?.margin ?? 2,
    errorCorrectionLevel: options?.level ?? 'M',
    color: { dark: options?.dark ?? '#000000', light: options?.light ?? '#ffffff' },
  });

/** Encodes `text` as a scalable SVG string for crisp printing at any size. */
export const toQrSvgString = (text: string, options?: QrOptions) =>
  QRCode.toString(text, {
    type: 'svg',
    margin: options?.margin ?? 2,
    errorCorrectionLevel: options?.level ?? 'M',
    color: { dark: options?.dark ?? '#000000', light: options?.light ?? '#ffffff' },
  });

/** Triggers a browser download of a data URL (e.g. a PNG). */
export const downloadDataUrl = (dataUrl: string, filename: string) => {
  const anchor = document.createElement('a');
  anchor.href = dataUrl;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
};

/** Triggers a browser download of an SVG string as a file. */
export const downloadSvg = (svg: string, filename: string) => {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  downloadDataUrl(url, filename);
  URL.revokeObjectURL(url);
};
