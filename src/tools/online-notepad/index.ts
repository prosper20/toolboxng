import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const onlineNotepad: ToolConfig = {
  slug: 'online-notepad',
  title: 'Online Notepad',
  description: 'A distraction-free online notepad that autosaves to your browser. Private, no sign-up.',
  category: 'productivity',
  tags: ['online notepad', 'notepad', 'notes', 'scratchpad', 'text editor'],
  addedDate: '2026-06-12',
  keywords: [
    'online notepad',
    'notepad online',
    'online notes',
    'web notepad',
    'notepad app online',
  ],
  icon: '🗒️',
  faq,
  jsonLdType: 'WebApplication',
};
