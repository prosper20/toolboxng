import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'How do I convert images to a PDF?',
    a: 'Select one or more images (JPG, PNG, or WebP). Each becomes a page in the order you chose them, and the combined PDF downloads automatically.',
  },
  {
    q: 'Are my images uploaded anywhere?',
    a: 'No. The PDF is built entirely in your browser, so your images never leave your device — ideal for sensitive documents.',
  },
  {
    q: 'Can I combine multiple images into one PDF?',
    a: 'Yes. Choose several images at once and they are all added to a single PDF, one image per page.',
  },
  {
    q: 'What order will the pages be in?',
    a: 'Pages follow the order the files are listed after you select them. Select the images in the sequence you want.',
  },
  {
    q: 'Which image formats are supported?',
    a: 'JPG and PNG are embedded directly; WebP and other formats are converted to JPG automatically before being added.',
  },
];
