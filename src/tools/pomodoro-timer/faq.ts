import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is the Pomodoro Technique?',
    a: 'A time-management method that breaks work into 25-minute focus sessions separated by short breaks, with a longer break after about four sessions.',
  },
  {
    q: 'How long are the intervals?',
    a: 'This timer uses the classic lengths: 25 minutes of focus, 5-minute short breaks, and a 15-minute long break.',
  },
  {
    q: 'Will it make a sound when the timer ends?',
    a: 'Yes. A short chime plays when a session finishes, generated in your browser — no audio file needed. Keep the tab open for it to ring.',
  },
  {
    q: 'Does it keep counting if I switch tabs?',
    a: 'The timer keeps running while the tab is open. Some browsers slow background timers, so it is best to keep the Pomodoro tab visible.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. The timer runs entirely in your browser with no sign-up.',
  },
];
