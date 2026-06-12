import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const pomodoroTimer: ToolConfig = {
  slug: 'pomodoro-timer',
  title: 'Pomodoro Timer',
  description: 'A free online Pomodoro timer with 25-minute focus sessions, breaks, and an end-of-session chime.',
  category: 'productivity',
  tags: ['pomodoro', 'pomodoro timer', 'focus timer', 'study timer', 'productivity'],
  addedDate: '2026-06-12',
  featured: true,
  keywords: [
    'pomodoro timer',
    'online pomodoro timer',
    '25 minute timer',
    'focus timer',
    'study timer',
  ],
  icon: '🍅',
  faq,
  jsonLdType: 'WebApplication',
};
