import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How are words counted?',
    a: 'The tool splits your text on spaces and line breaks, then counts the non-empty chunks. Hyphenated words like "well-known" count as a single word.',
  },
  {
    q: 'Does the character count include spaces?',
    a: 'There are two counts: one includes spaces (what most platforms measure) and one excludes them, for fields that ignore whitespace.',
  },
  {
    q: 'What are the platform limits shown?',
    a: 'Common limits people write to: X/Twitter posts (280), SEO meta titles (~60) and descriptions (~160), WhatsApp status (700), and Instagram captions (2,200). The tool shows how many characters you have left for each.',
  },
  {
    q: 'How is reading time calculated?',
    a: 'It divides the word count by an average reading speed of 200 words per minute and rounds to the nearest minute.',
  },
  {
    q: 'Is there a limit on how much text I can paste?',
    a: 'No practical limit - paste an entire essay or article. Everything is counted instantly in your browser.',
  },
  {
    q: 'Is my text saved or sent anywhere?',
    a: 'No. All counting happens locally in your browser. Your text never leaves your device.',
  },
];
