import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const youtubeThumbnailDownloader: ToolConfig = {
  slug: 'youtube-thumbnail-downloader',
  title: 'YouTube Thumbnail Downloader',
  description: 'Download the thumbnail of any YouTube video in HD and other resolutions. Just paste the link.',
  category: 'social',
  tags: ['youtube thumbnail', 'thumbnail downloader', 'youtube', 'download thumbnail', 'hd'],
  addedDate: '2026-06-12',
  keywords: [
    'youtube thumbnail downloader',
    'download youtube thumbnail',
    'youtube thumbnail download hd',
    'yt thumbnail grabber',
    'save youtube thumbnail',
  ],
  icon: '🖼️',
  faq,
  jsonLdType: 'WebApplication',
};
