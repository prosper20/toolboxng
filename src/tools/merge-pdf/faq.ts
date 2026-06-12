import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I merge PDF files?',
    a: 'Select two or more PDFs. They are combined in the order listed, and the merged file downloads — all in your browser.',
  },
  {
    q: 'Are my PDFs uploaded to a server?',
    a: 'No. The merge happens entirely in your browser using an in-browser PDF library, so your documents never leave your device.',
  },
  {
    q: 'In what order are the PDFs combined?',
    a: 'In the order they appear in the list after you select them. Choose the files in the sequence you want the pages to follow.',
  },
  {
    q: 'Is there a limit on the number or size of files?',
    a: 'There is no fixed limit, but very large files depend on your device\'s memory since everything is processed locally.',
  },
  {
    q: 'Why won\'t my PDF merge?',
    a: 'Password-protected or encrypted PDFs cannot be merged until they are unlocked. Make sure each file is a standard, unlocked PDF.',
  },
];
