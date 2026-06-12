import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'Is this QR code generator really free?',
    a: 'Yes. You can generate and download unlimited QR codes as PNG or SVG with no account, no watermark, and no expiry. The codes are static, so they keep working forever.',
  },
  {
    q: 'Do the QR codes expire?',
    a: 'No. These are static QR codes — the link or text is encoded directly into the pattern, so they never expire and do not depend on our servers staying online.',
  },
  {
    q: 'What is the difference between PNG and SVG?',
    a: 'PNG is a fixed-resolution image, ideal for screens, social posts, and quick sharing. SVG is a vector file that stays perfectly sharp at any size, so use it for printing on banners, packaging, or business cards.',
  },
  {
    q: 'What does error correction do?',
    a: 'Error correction adds redundancy so a code still scans when part of it is damaged, dirty, or covered. Higher levels (Q or H) are more robust but hold less data — handy for printed codes or codes with a logo on top.',
  },
  {
    q: 'Can I make a QR code for Wi-Fi or a phone number?',
    a: 'Yes. For Wi-Fi, encode the text WIFI:T:WPA;S:NetworkName;P:Password;; and for a phone number use tel:+2348012345678. Anyone who scans it can connect or call with one tap.',
  },
  {
    q: 'Is my data sent to a server?',
    a: 'No. The QR code is generated entirely in your browser. The text you encode never leaves your device.',
  },
];
