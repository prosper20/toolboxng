import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a social share link?',
    a: 'A URL that opens a platform\'s share dialog with your link (and optional message) already filled in. It powers the "Share on WhatsApp/Facebook/X" buttons you see on websites.',
  },
  {
    q: 'How do I add a share button to my website?',
    a: 'Copy the generated link and use it as the href of an anchor tag, e.g. <a href="…" target="_blank">Share on WhatsApp</a>. No script or SDK is needed.',
  },
  {
    q: 'Which platforms are supported?',
    a: 'WhatsApp, Facebook, X (Twitter), LinkedIn, Telegram, and email via a mailto link.',
  },
  {
    q: 'Do these links need an API key?',
    a: 'No. They use each platform\'s official public share endpoint, so they work without any key, login, or tracking script.',
  },
  {
    q: 'Is my data sent anywhere?',
    a: 'No. The links are assembled entirely in your browser.',
  },
];
