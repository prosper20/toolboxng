import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const loanCalculator: ToolConfig = {
  slug: 'loan-calculator',
  title: 'Loan & EMI Calculator',
  description: 'Calculate monthly loan repayments (EMI), total interest, and total cost from amount, rate, and term.',
  category: 'business',
  tags: ['loan calculator', 'emi calculator', 'loan repayment', 'interest', 'finance'],
  addedDate: '2026-06-12',
  keywords: [
    'loan calculator',
    'emi calculator',
    'monthly repayment calculator',
    'loan interest calculator',
    'loan repayment calculator',
  ],
  icon: '🏦',
  faq,
  jsonLdType: 'WebApplication',
};
