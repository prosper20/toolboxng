import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a hash?',
    a: 'A hash is a fixed-length fingerprint of some data. The same input always gives the same hash, and any change to the input produces a completely different hash.',
  },
  {
    q: 'Which hash algorithms are supported?',
    a: 'SHA-256, SHA-1, SHA-384, and SHA-512 - all computed with your browser\'s Web Crypto API.',
  },
  {
    q: 'Can I reverse a hash to get the original text?',
    a: 'No. Hashing is one-way by design. You can only verify a guess by hashing it and comparing, not recover the input from the hash.',
  },
  {
    q: 'Why is MD5 not included?',
    a: 'The Web Crypto API does not provide MD5 because it is cryptographically broken. SHA-256 is the recommended modern choice for new work.',
  },
  {
    q: 'Is my text sent to a server?',
    a: 'No. Hashing happens entirely in your browser, so your input never leaves your device.',
  },
];
