/**
 * Long-form SEO body for the Social Share Link Generator tool.
 */
export const SeoContent = () => (
  <>
    <p>
      This tool builds <strong>share links</strong> for the major social
      platforms from a single URL and an optional message. Drop the generated link
      into a button, an email, or a post and it opens a pre-filled share dialog —
      no platform SDK or tracking script required.
    </p>

    <h3>Platforms supported</h3>
    <ul>
      <li><strong>WhatsApp</strong> — opens a chat with your message and link ready to send.</li>
      <li><strong>Facebook</strong> — opens the share dialog for your URL.</li>
      <li><strong>X (Twitter)</strong> — pre-fills a tweet with your text and link.</li>
      <li><strong>LinkedIn</strong> — shares your URL to a post.</li>
      <li><strong>Telegram</strong> — forwards your link and message.</li>
      <li><strong>Email</strong> — a mailto link with subject and body filled in.</li>
    </ul>

    <h3>How to use the links</h3>
    <p>
      Paste your page URL and an optional message, then copy any link. Use it as
      the <code>href</code> of a "Share" button on your site —{' '}
      <code>&lt;a href="…" target="_blank"&gt;Share on WhatsApp&lt;/a&gt;</code> —
      or paste it anywhere a link works. These are the platforms' own official
      share endpoints, so they keep working without an API key.
    </p>

    <p>
      The links are built in your browser. To make a tap-to-chat WhatsApp link for
      a specific number instead, use the{' '}
      <a href="/tool/whatsapp-link-generator">WhatsApp Link Generator</a>; to add
      campaign tracking, run the URL through the{' '}
      <a href="/tool/utm-link-builder">UTM Link Builder</a> first.
    </p>
  </>
);
