import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How is BMI calculated?',
    a: 'In metric, BMI = weight in kilograms divided by height in metres squared. In imperial, BMI = 703 × weight in pounds ÷ height in inches squared.',
  },
  {
    q: 'What is a healthy BMI range?',
    a: 'A BMI between 18.5 and 24.9 is considered normal weight. Below 18.5 is underweight, 25–29.9 is overweight, and 30 or above is obese.',
  },
  {
    q: 'Is BMI accurate for everyone?',
    a: 'BMI is a general screening tool. It does not separate muscle from fat or account for age, sex, and body type, so athletes and some groups may get misleading results.',
  },
  {
    q: 'Can I use pounds and inches?',
    a: 'Yes. Switch to the imperial tab to enter height in inches and weight in pounds.',
  },
  {
    q: 'Is my data stored?',
    a: 'No. Your height and weight are used only in your browser and are never sent anywhere.',
  },
];
