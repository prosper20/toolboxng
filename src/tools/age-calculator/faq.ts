import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How does the age calculator work?',
    a: 'It compares your date of birth with today\'s date and breaks the difference into completed years, months, and days, accounting for months of different lengths and leap years.',
  },
  {
    q: 'Does it account for leap years?',
    a: 'Yes. The calculation uses real calendar dates, so leap years and varying month lengths are handled correctly.',
  },
  {
    q: 'Can I calculate age on a future or past date?',
    a: 'This tool calculates your age as of today. The birth date must be in the past; future dates are rejected.',
  },
  {
    q: 'How is "days to next birthday" worked out?',
    a: 'It finds the next occurrence of your birth month and day from today and counts the days until then. On your birthday it shows a celebration message.',
  },
  {
    q: 'Is my date of birth stored?',
    a: 'No. Everything is calculated in your browser and your date of birth is never sent anywhere.',
  },
];
