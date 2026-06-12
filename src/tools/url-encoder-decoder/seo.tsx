/**
 * Long-form SEO body for the URL Encoder/Decoder tool.
 */
export const SeoContent = () => (
  <>
    <p>
      URL encoding (also called percent-encoding) replaces characters that aren't
      safe in a web address - spaces, ampersands, question marks, accented
      letters - with a <code>%</code> followed by their hex code. This tool{' '}
      <strong>encodes text for use in a URL</strong> and{' '}
      <strong>decodes percent-encoded text</strong> back to readable form.
    </p>

    <h3>When you need it</h3>
    <ul>
      <li>
        <strong>Query parameters</strong> - safely pass values with spaces or
        symbols, e.g. a search term or a name.
      </li>
      <li>
        <strong>Building links</strong> - encode a redirect URL that you're
        passing inside another URL.
      </li>
      <li>
        <strong>Debugging</strong> - decode an ugly link from an email or browser
        bar to see what it really contains.
      </li>
      <li>
        <strong>APIs &amp; tracking</strong> - encode UTM values and API
        parameters correctly.
      </li>
    </ul>

    <h3>How it works</h3>
    <p>
      This tool uses <code>encodeURIComponent</code>, which escapes everything
      that isn't a letter, digit, or one of <code>- _ . ! ~ * ' ( )</code>. That
      makes it ideal for encoding a single value (like one query parameter),
      because it also escapes <code>&amp;</code>, <code>=</code>, and{' '}
      <code>?</code> - the characters that separate parts of a URL. A space
      becomes <code>%20</code>, an ampersand becomes <code>%26</code>, and so on.
    </p>

    <p>
      Everything runs in your browser. For tracking links specifically, encode
      each parameter value here before assembling your final URL.
    </p>
  </>
);
