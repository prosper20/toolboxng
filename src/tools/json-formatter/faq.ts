import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What does a JSON formatter do?',
    a: 'It re-indents JSON so it is easy to read (beautify), or strips all whitespace to make it compact (minify). It also validates the JSON and reports any syntax errors.',
  },
  {
    q: 'How do I know if my JSON is valid?',
    a: 'Paste it in - if there is a problem, an error message appears with the reason, such as an unexpected token or a position in the text. Valid JSON formats instantly with no error.',
  },
  {
    q: 'Why is my JSON invalid?',
    a: 'The most common causes are trailing commas, single quotes instead of double quotes, unquoted keys, or comments - none of which are allowed in standard JSON.',
  },
  {
    q: 'What is the difference between beautify and minify?',
    a: 'Beautify adds line breaks and indentation for humans. Minify removes them for machines, producing the smallest valid JSON to save bandwidth.',
  },
  {
    q: 'Is my JSON uploaded to a server?',
    a: 'No. Formatting and validation use your browser\'s built-in JSON parser, so your data never leaves your device.',
  },
];
