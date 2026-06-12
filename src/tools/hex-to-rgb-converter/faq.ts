import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I convert HEX to RGB?',
    a: 'Split the six-digit hex code into three pairs and read each as a base-16 number. #22c55e is red 34, green 197, blue 94 — or rgb(34, 197, 94). This tool does it instantly.',
  },
  {
    q: 'What is the difference between RGB and HSL?',
    a: 'RGB describes a colour by its red, green, and blue components. HSL describes it by hue, saturation, and lightness, which is more intuitive for making a colour lighter, darker, or less saturated.',
  },
  {
    q: 'Does it accept 3-digit hex codes?',
    a: 'Yes. Shorthand like #2c5 is expanded automatically to its six-digit form (#22cc55) before converting.',
  },
  {
    q: 'Can I pick a colour visually?',
    a: 'Yes. Use the colour picker to choose a colour and the HEX, RGB, and HSL values update to match.',
  },
  {
    q: 'Is anything sent to a server?',
    a: 'No. All conversion happens in your browser.',
  },
];
