'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'social-share-link-generator';

const buildLinks = (url: string, text: string): { name: string; href: string }[] => {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  const tu = encodeURIComponent(text ? `${text} ${url}` : url);
  return [
    { name: 'WhatsApp', href: `https://wa.me/?text=${tu}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: 'X (Twitter)', href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${t}` },
    { name: 'Email', href: `mailto:?subject=${t}&body=${tu}` },
  ];
};

export const SocialShareLinkGenerator = () => {
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [copied, setCopied] = useState('');

  const ready = url.trim().length > 0;
  const links = ready ? buildLinks(url.trim(), text.trim()) : [];

  const handleCopy = async (href: string, name: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    await navigator.clipboard.writeText(href);
    setCopied(name);
    trackEvent('copy_clicked', { slug: SLUG });
    setTimeout(() => setCopied(''), 2000);
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none';

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="space-y-5">
        <div>
          <label htmlFor="share-url" className="mb-2 block text-[13px] font-medium text-ink">
            URL to share
          </label>
          <input
            id="share-url"
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (e.target.value.length === 1) {
                trackEvent('tool_used', { slug: SLUG, action: 'build' });
              }
            }}
            placeholder="https://example.com/page"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="share-text" className="mb-2 block text-[13px] font-medium text-ink">
            Message <span className="font-normal text-ink-4">(optional)</span>
          </label>
          <input id="share-text" type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Check this out!" className={inputClass} />
        </div>
      </div>

      {ready ? (
        <div className="mt-7 space-y-2">
          {links.map((l) => (
            <div key={l.name} className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-4 py-2.5">
              <span className="w-24 shrink-0 text-[13px] font-medium text-ink">{l.name}</span>
              <span className="w-full overflow-x-auto whitespace-nowrap font-mono text-[12px] text-ink-3">{l.href}</span>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-[12px] font-medium text-ink transition-all duration-150 hover:border-line-strong hover:bg-surface"
              >
                Open
              </a>
              <button
                type="button"
                onClick={() => handleCopy(l.href, l.name)}
                className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-[12px] font-medium text-ink transition-all duration-150 hover:border-line-strong hover:bg-surface"
              >
                {copied === l.name ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
