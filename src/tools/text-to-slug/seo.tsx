/**
 * Long-form SEO body for the Text to Slug tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A slug is the clean, readable part of a URL that identifies a page —{' '}
      <code>/best-tools-in-lagos</code> rather than <code>/post?id=42</code>. This
      tool turns any title or sentence into a <strong>URL-friendly slug</strong>:
      lower-cased, spaces and punctuation replaced with a separator, accents
      stripped, and stray separators trimmed from the ends.
    </p>

    <h3>Why slugs matter for SEO</h3>
    <ul>
      <li>
        <strong>Readable URLs</strong> — both people and search engines understand
        a descriptive slug at a glance.
      </li>
      <li>
        <strong>Keywords in the URL</strong> — a slug that contains your target
        phrase is a small but real ranking and click-through signal.
      </li>
      <li>
        <strong>Clean sharing</strong> — tidy links look trustworthy when pasted
        into chats and social posts.
      </li>
    </ul>

    <h3>How it works</h3>
    <p>
      The tool converts text to lower case, removes accents (so "café" becomes
      "cafe"), replaces any run of non-alphanumeric characters with your chosen
      separator (hyphen or underscore), and trims separators from the start and
      end. Hyphens are the SEO-preferred separator for words in a URL.
    </p>

    <p>
      Everything runs in your browser. For other text transforms, see the{' '}
      <a href="/tool/case-converter">Case Converter</a>.
    </p>
  </>
);
