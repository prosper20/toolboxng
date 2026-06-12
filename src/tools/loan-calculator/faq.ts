import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is EMI?',
    a: 'EMI means Equated Monthly Instalment — the fixed amount you repay each month on a loan until it is fully paid off, covering both interest and principal.',
  },
  {
    q: 'How is the monthly payment calculated?',
    a: 'Using the standard amortisation formula EMI = P·r·(1+r)ⁿ / ((1+r)ⁿ − 1), where P is the loan amount, r is the monthly interest rate, and n is the number of months.',
  },
  {
    q: 'Does a longer term mean a cheaper loan?',
    a: 'No. A longer term lowers the monthly payment but increases the total interest you pay. Always compare the total repaid, not just the monthly figure.',
  },
  {
    q: 'Is this a reducing-balance or flat-rate calculation?',
    a: 'It uses reducing-balance (amortised) interest, where interest is charged on the outstanding balance. Flat-rate loans cost more for the same headline rate.',
  },
  {
    q: 'Are the results exact?',
    a: 'They are accurate estimates. A lender may apply fees, insurance, or rounding that slightly change the actual figures.',
  },
];
