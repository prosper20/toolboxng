import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I calculate a discount?',
    a: 'Multiply the original price by the discount percentage divided by 100 to find the saving, then subtract that from the price. 20% off 10,000 saves 2,000, giving a final price of 8,000.',
  },
  {
    q: 'How do I work out the final price after a discount?',
    a: 'Enter the original price and discount percent — the calculator shows both the amount saved and the final price you pay.',
  },
  {
    q: 'Can the discount be more than 100%?',
    a: 'A discount cannot exceed 100% of the price, so the tool caps it at 100%, which makes the item free.',
  },
  {
    q: 'Does it include tax?',
    a: 'No, it calculates the discount only. Use the VAT Calculator if you also need to add or remove tax.',
  },
  {
    q: 'Are my numbers stored?',
    a: 'No. Everything is calculated in your browser.',
  },
];
