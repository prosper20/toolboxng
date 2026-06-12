import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a vCard QR code?',
    a: 'It is a QR code containing a vCard — the standard contact format phones understand. Scanning it lets someone save your name, phone, email, and more as a contact in one step.',
  },
  {
    q: 'What happens when someone scans it?',
    a: 'Their phone camera recognises the contact data and offers to create a new contact with all the fields pre-filled. They just tap Save.',
  },
  {
    q: 'Which fields can I include?',
    a: 'First and last name, phone, email, company, job title, and website. Only a name is required; leave the rest blank if you don\'t need them.',
  },
  {
    q: 'Should I download PNG or SVG?',
    a: 'Use SVG for printing on business cards or signage so it stays sharp at any size. PNG is best for screens, slides, and email signatures.',
  },
  {
    q: 'Is my contact information uploaded?',
    a: 'No. The vCard and QR code are generated entirely in your browser; nothing is sent to a server.',
  },
];
