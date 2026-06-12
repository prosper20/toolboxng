import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I calculate X% of a number?',
    a: 'Divide the percentage by 100 and multiply by the number. For example, 15% of 2,000 is (15 ÷ 100) × 2,000 = 300. The first calculator does this automatically.',
  },
  {
    q: 'How do I find what percentage one number is of another?',
    a: 'Divide the part by the whole and multiply by 100. A score of 42 out of 50 is (42 ÷ 50) × 100 = 84%.',
  },
  {
    q: 'How is percentage increase or decrease calculated?',
    a: 'Subtract the old value from the new value, divide by the old value, and multiply by 100. Going from 8,000 to 10,000 is a 25% increase; the tool also tells you whether it is an increase or a decrease.',
  },
  {
    q: 'Does it handle decimals?',
    a: 'Yes. You can enter decimal values and the results are rounded to a few decimal places for readability.',
  },
  {
    q: 'Are my numbers sent anywhere?',
    a: 'No. All calculations run in your browser and nothing is uploaded.',
  },
];
