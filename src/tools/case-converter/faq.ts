import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is the difference between Title Case and Sentence case?',
    a: 'Title Case capitalises the first letter of every word ("The Quick Brown Fox"). Sentence case capitalises only the first word of each sentence ("The quick brown fox").',
  },
  {
    q: 'What is camelCase, snake_case, and kebab-case?',
    a: 'They are naming styles used in code. camelCase joins words with capitals after the first (userName), snake_case uses underscores (user_name), and kebab-case uses hyphens (user-name) — handy for variables, database fields, and URL slugs.',
  },
  {
    q: 'Can I convert text that is in ALL CAPS back to normal?',
    a: 'Yes. Paste the all-caps text and choose Sentence case or Title Case to restore normal capitalisation.',
  },
  {
    q: 'Does it keep my punctuation?',
    a: 'The upper, lower, Title, and Sentence cases keep punctuation. The programmer cases (camel, snake, kebab) strip punctuation because those formats only allow letters, numbers, and a single separator.',
  },
  {
    q: 'Is my text uploaded anywhere?',
    a: 'No. The conversion happens entirely in your browser and your text is never sent to a server.',
  },
];
