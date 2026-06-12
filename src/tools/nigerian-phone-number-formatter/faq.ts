import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is the E.164 format for a Nigerian number?',
    a: 'E.164 is the international standard format: +234 followed by the 10-digit number with no leading zero and no spaces. For example, 0803 123 4567 becomes +2348031234567.',
  },
  {
    q: 'How do I convert 0803 to +234?',
    a: 'Drop the leading 0 and add +234. So 08031234567 becomes +2348031234567. This tool does the conversion automatically in every format.',
  },
  {
    q: 'How accurate is the network detection?',
    a: 'It is based on the original prefix allocation (e.g. 0803 is MTN, 0805 is Glo). Because numbers can be ported between networks, the detected operator may differ from the current one.',
  },
  {
    q: 'What formats can I paste in?',
    a: 'Local (08031234567), international (+2348031234567 or 2348031234567), or the bare 10 digits (8031234567). Spaces, dashes, and brackets are ignored.',
  },
  {
    q: 'Is my number sent anywhere?',
    a: 'No. The formatting and network lookup run entirely in your browser.',
  },
];
