import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'What is a click-to-call link?',
    a: 'A link using the tel: scheme, like tel:+2348031234567. When tapped on a phone it opens the dialler with your number ready to call, so visitors can reach you in one tap.',
  },
  {
    q: 'How do I add a prefilled SMS message?',
    a: 'Switch to SMS link and type your message. The tool builds an sms: link with a body parameter, so the recipient\'s text app opens with your message already drafted.',
  },
  {
    q: 'Do tel: and sms: links work on every phone?',
    a: 'Yes, tel: links work universally on iOS and Android. sms: links also work everywhere, though a few older devices ignore the prefilled body — the number still fills in correctly.',
  },
  {
    q: 'What happens when I click the link on a computer?',
    a: 'On desktop, a tel: link opens whatever calling app is set as default (such as Skype or your phone-link software). On a phone it opens the dialler directly.',
  },
  {
    q: 'How do I put the link on my website?',
    a: 'Use an anchor tag, for example <a href="tel:+2348031234567">Call us</a>. Paste the generated link as the href value.',
  },
  {
    q: 'Is my phone number sent anywhere?',
    a: 'No. The link is built entirely in your browser and nothing is sent to a server.',
  },
];
