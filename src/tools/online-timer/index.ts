import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const onlineTimer: ToolConfig = {
  slug: 'online-timer',
  title: 'Online Timer & Stopwatch',
  description: 'A free online countdown timer and stopwatch with laps and an end-of-time chime. No sign-up.',
  category: 'productivity',
  tags: ['online timer', 'countdown timer', 'stopwatch', 'timer', 'set a timer'],
  addedDate: '2026-06-12',
  keywords: [
    'online timer',
    'countdown timer',
    'online stopwatch',
    'set a timer',
    'timer online',
  ],
  icon: '⏲️',
  faq,
  jsonLdType: 'WebApplication',
};
