import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How does the fancy text generator work?',
    a: 'It converts your letters into look-alike Unicode characters (like bold, italic, or cursive symbols). Because they are standard Unicode, you can copy and paste them into almost any app.',
  },
  {
    q: 'Will fancy text work on Instagram and TikTok?',
    a: 'Yes. The styled text is Unicode, which Instagram, TikTok, X, Facebook, WhatsApp, and Discord all render natively in bios, captions, and names.',
  },
  {
    q: 'Is this a real font?',
    a: 'No. There are no fonts to install — the tool swaps your letters for Unicode symbols that resemble fancy fonts, so they travel with the text wherever you paste it.',
  },
  {
    q: 'Why does some text not show on every device?',
    a: 'A few rarer styles depend on the device having the right Unicode glyphs. If a style looks like boxes on one device, choose a more widely supported style like Bold or Italic.',
  },
  {
    q: 'Should I use fancy text everywhere?',
    a: 'Use it for decoration like bios and names. Screen readers and search engines can\'t read it as normal words, so avoid it for important information or long paragraphs.',
  },
];
