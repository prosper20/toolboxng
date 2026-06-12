import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'Does the notepad save my notes automatically?',
    a: 'Yes. Everything you type is saved instantly in your browser, so your note is still there when you return to the page.',
  },
  {
    q: 'Where are my notes stored?',
    a: 'In your browser\'s localStorage on this device. Nothing is uploaded to a server, which keeps your notes private.',
  },
  {
    q: 'Will my notes sync to other devices?',
    a: 'No. Because they are saved locally in this browser, they won\'t appear on another device or browser. Download a .txt copy if you need it elsewhere.',
  },
  {
    q: 'Will I lose my notes?',
    a: 'They stay until you clear them or wipe your browser data. For anything important, use Download .txt to keep a permanent copy.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. The notepad works instantly with no sign-up or login.',
  },
];
