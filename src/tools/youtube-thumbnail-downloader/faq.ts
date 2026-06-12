import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I download a YouTube video thumbnail?',
    a: 'Paste the video URL (or its 11-character ID). The tool shows the thumbnail in every resolution — click download to save the size you want.',
  },
  {
    q: 'What is the highest resolution available?',
    a: 'Full HD at 1280×720 (the "maxres" thumbnail). Not every video has one; if it appears blank, use the HQ 480×360 version, which is always available.',
  },
  {
    q: 'Does it work with youtu.be and Shorts links?',
    a: 'Yes. Standard watch links, youtu.be short links, Shorts, embed, and live URLs are all supported, as is pasting the bare video ID.',
  },
  {
    q: 'Do I need an account or API key?',
    a: 'No. Thumbnails are read directly from YouTube\'s public image servers, so no login, API, or sign-up is required.',
  },
  {
    q: 'Can I use any thumbnail I download?',
    a: 'Thumbnails are owned by their creators. Download for personal reference or your own videos, and get permission before reusing someone else\'s.',
  },
];
