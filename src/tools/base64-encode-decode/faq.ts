import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is Base64 encoding?',
    a: 'Base64 represents data using 64 safe characters (A–Z, a–z, 0–9, + and /). It lets binary or text data pass safely through systems that only handle plain text.',
  },
  {
    q: 'Does Base64 encrypt my data?',
    a: 'No. Base64 is encoding, not encryption - anyone can decode it. Never use it to protect secrets; use it only to transport data safely.',
  },
  {
    q: 'Does it support emoji and accented characters?',
    a: 'Yes. Text is treated as UTF-8 before encoding, so emoji, accents, and non-Latin scripts encode and decode correctly.',
  },
  {
    q: 'Why is my decoded text garbled or showing an error?',
    a: 'The input probably is not valid Base64 - it may have extra spaces, missing padding (=), or characters outside the Base64 alphabet. Check that you pasted the full string.',
  },
  {
    q: 'Is my text sent to a server?',
    a: 'No. Encoding and decoding run entirely in your browser.',
  },
];
