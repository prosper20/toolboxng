import type { FaqItem } from '@/utils/tools/types';

/**
 * Tool-local FAQ. Rendered by FAQSection and mirrored into FAQPage JSON-LD.
 */
export const faq: FaqItem[] = [
  {
    q: 'What is a WhatsApp click-to-chat link?',
    a: 'A wa.me URL that opens WhatsApp on the recipient\'s device and pre-fills your phone number — and optionally a starter message — so they can begin a chat with one tap.',
  },
  {
    q: 'Do I need to save the contact first?',
    a: 'No. The whole point of click-to-chat links is to skip saving contacts. Anyone with the link can open a chat with you without adding you to their address book.',
  },
  {
    q: 'What format should the phone number be in?',
    a: 'Digits only, in full international format with country code but no plus sign, spaces, or dashes. For a Nigerian number like +234 801 234 5678 you would enter 2348012345678.',
  },
  {
    q: 'Is there a character limit on the prefilled message?',
    a: 'WhatsApp\'s documented limit is roughly 1,000 characters in the URL. Keep messages short — a single sentence usually works best.',
  },
  {
    q: 'Will this work on iPhone and Android?',
    a: 'Yes. wa.me links open WhatsApp on iOS, Android, and the WhatsApp Web/Desktop apps. If the recipient does not have WhatsApp installed, the link will open the WhatsApp landing page.',
  },
  {
    q: 'Is my data sent anywhere?',
    a: 'No. The link is generated entirely in your browser. Nothing is sent to a server.',
  },
];
