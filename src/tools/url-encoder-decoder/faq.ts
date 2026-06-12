import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is URL encoding?',
    a: 'URL encoding, or percent-encoding, replaces unsafe characters in a web address with a % sign followed by their hexadecimal code - for example, a space becomes %20.',
  },
  {
    q: 'Why do I need to encode a URL?',
    a: 'Characters like spaces, &, ?, =, and accented letters have special meaning or are not allowed in URLs. Encoding them ensures the link works and the value is read correctly.',
  },
  {
    q: 'What is the difference between encodeURIComponent and encodeURI?',
    a: 'This tool uses encodeURIComponent, which escapes &, =, ? and / too - ideal for a single query value. encodeURI leaves those intact for encoding a whole URL. Use this tool for individual parameter values.',
  },
  {
    q: 'Why does decoding sometimes fail?',
    a: 'Decoding fails when the text has a stray % not followed by two valid hex digits, or an incomplete escape sequence. Check the string is fully and correctly encoded.',
  },
  {
    q: 'Is my data sent anywhere?',
    a: 'No. Encoding and decoding happen entirely in your browser.',
  },
];
