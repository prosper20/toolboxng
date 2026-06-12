import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a UTM link?',
    a: 'A UTM link is a normal URL with extra utm_ parameters added. They tell analytics tools like Google Analytics which campaign, source, and medium a visitor came from.',
  },
  {
    q: 'Which UTM parameters are required?',
    a: 'utm_source, utm_medium, and utm_campaign are the core three. utm_term and utm_content are optional, used mainly for paid keywords and A/B testing creatives.',
  },
  {
    q: 'Should UTM values be uppercase or lowercase?',
    a: 'Use lowercase consistently. Analytics treats "Facebook" and "facebook" as different sources, which fragments your reports.',
  },
  {
    q: 'Does it handle spaces and special characters?',
    a: 'Yes. Values are URL-encoded automatically, so a campaign name with spaces or symbols produces a valid, working link.',
  },
  {
    q: 'Is my URL sent anywhere?',
    a: 'No. The link is built entirely in your browser.',
  },
];
