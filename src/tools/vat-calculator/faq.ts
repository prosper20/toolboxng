import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is the VAT rate in Nigeria?',
    a: 'Nigeria\'s standard VAT rate is 7.5%. The calculator uses 7.5% by default, but you can change it to any rate for other countries.',
  },
  {
    q: 'How do I add VAT to a price?',
    a: 'Choose "Add VAT", enter the amount before tax and the rate. At 7.5%, ₦10,000 becomes ₦10,750 — that is ₦750 of VAT on top.',
  },
  {
    q: 'How do I remove VAT from a total?',
    a: 'Choose "Remove VAT" and enter the VAT-inclusive amount. The tool divides by 1 plus the rate to find the net price and the VAT portion. ₦10,750 at 7.5% gives ₦10,000 net and ₦750 VAT.',
  },
  {
    q: 'Why is removing VAT not just subtracting 7.5%?',
    a: 'Because the 7.5% was added to the smaller net amount, not the gross. Subtracting 7.5% from the gross overstates the deduction. Dividing by 1.075 gives the correct net figure.',
  },
  {
    q: 'Can I use it for other countries?',
    a: 'Yes. Just change the rate — for example 20% for the UK or 15% for South Africa. The maths works for any VAT or sales-tax percentage.',
  },
  {
    q: 'Are my numbers stored?',
    a: 'No. Everything is calculated locally in your browser and nothing is sent to a server.',
  },
];
