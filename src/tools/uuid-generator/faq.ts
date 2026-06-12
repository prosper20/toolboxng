import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a UUID?',
    a: 'A UUID is a 128-bit Universally Unique Identifier. It lets you label records, files, or requests uniquely without a central system assigning IDs.',
  },
  {
    q: 'What version of UUID does this generate?',
    a: 'Version 4 - the random variant. 122 of its bits are randomly generated, so collisions are practically impossible.',
  },
  {
    q: 'Are these UUIDs truly random and safe to use?',
    a: 'Yes. They are produced by your browser\'s cryptographically secure random generator (crypto.randomUUID), the same source used for security-sensitive values.',
  },
  {
    q: 'Can two generated UUIDs ever be the same?',
    a: 'The probability is so small it can be ignored in practice - you would need to generate billions per second for many years to have a meaningful chance of a collision.',
  },
  {
    q: 'Are the UUIDs stored or sent anywhere?',
    a: 'No. They are generated locally in your browser and never leave your device.',
  },
];
