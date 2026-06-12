import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I set an online timer?',
    a: 'Enter the hours, minutes, and seconds you want on the Countdown tab and press Start. A chime sounds when it reaches zero.',
  },
  {
    q: 'What is the difference between the timer and the stopwatch?',
    a: 'The countdown timer counts down from a set time and alerts you when it ends. The stopwatch counts up from zero to measure how long something takes, with optional lap times.',
  },
  {
    q: 'Will it make a sound when the countdown ends?',
    a: 'Yes, a short chime plays at zero, generated in your browser. Keep the tab open so it can ring.',
  },
  {
    q: 'Does the timer keep running in a background tab?',
    a: 'It keeps running, but some browsers slow timers in background tabs, which can affect accuracy. Keep the tab visible for best results.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. The timer and stopwatch run entirely in your browser with no account or download.',
  },
];
