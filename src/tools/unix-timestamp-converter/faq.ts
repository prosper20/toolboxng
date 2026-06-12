import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a Unix timestamp?',
    a: 'It is the number of seconds since 1 January 1970 at 00:00:00 UTC, known as the Unix epoch. It is a compact, timezone-independent way to represent a moment in time.',
  },
  {
    q: 'Is the timestamp in seconds or milliseconds?',
    a: 'Both are common. Unix timestamps are traditionally in seconds, while JavaScript uses milliseconds. This tool auto-detects: 13 or more digits is treated as milliseconds, otherwise seconds.',
  },
  {
    q: 'How do I convert a date to a timestamp?',
    a: 'Use the "Date → Unix timestamp" field, pick a date and time, and the tool shows the equivalent timestamp in both seconds and milliseconds.',
  },
  {
    q: 'Why does the local time differ from UTC?',
    a: 'The timestamp marks one universal instant. The local time applies your device\'s timezone offset, while UTC shows the same instant with no offset.',
  },
  {
    q: 'Is my data sent anywhere?',
    a: 'No. All conversions happen in your browser using your device\'s clock and timezone.',
  },
];
