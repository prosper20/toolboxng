import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a WhatsApp QR code?',
    a: 'A scannable code that encodes a wa.me chat link. When someone scans it with their phone camera, WhatsApp opens a chat with your number - and an optional prefilled message - without them having to save your contact first.',
  },
  {
    q: 'Is this different from the QR code inside the WhatsApp app?',
    a: 'Yes. The QR in WhatsApp settings only adds you as a contact when scanned inside the app. This code works with any phone camera and opens a ready-to-send chat, which is better for flyers, signage, and ads.',
  },
  {
    q: 'Do I need a WhatsApp Business account?',
    a: 'No. It works with any WhatsApp number, personal or Business. The code simply opens a chat to the number you enter.',
  },
  {
    q: 'How should I enter my phone number?',
    a: 'Use full international format with the country code and no plus sign or spaces. For a Nigerian number such as +234 801 234 5678, select Nigeria and type 8012345678.',
  },
  {
    q: 'Should I download PNG or SVG for printing?',
    a: 'Use SVG for anything printed larger than a flyer - it stays sharp at any size. PNG is fine for screens, social posts, and small prints.',
  },
  {
    q: 'Will my number or message be stored anywhere?',
    a: 'No. The link and QR code are generated entirely in your browser. Nothing is sent to a server.',
  },
];
