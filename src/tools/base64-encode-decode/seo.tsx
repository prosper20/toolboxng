/**
 * Long-form SEO body for the Base64 Encode/Decode tool.
 */
export const SeoContent = () => (
  <>
    <p>
      Base64 is a way of representing binary or text data using only 64 safe ASCII
      characters. This tool <strong>encodes text to Base64</strong> and{' '}
      <strong>decodes Base64 back to text</strong>, with full Unicode support - so
      emoji and accented characters survive the round trip intact.
    </p>

    <h3>What Base64 is used for</h3>
    <ul>
      <li>
        <strong>Data URIs</strong> - embedding small images or fonts directly in
        HTML and CSS.
      </li>
      <li>
        <strong>Email attachments</strong> - MIME encodes binary files as Base64.
      </li>
      <li>
        <strong>Tokens &amp; config</strong> - JWTs and many API keys are Base64
        (or Base64URL) encoded.
      </li>
      <li>
        <strong>Embedding data</strong> - passing binary safely through systems
        that only accept text.
      </li>
    </ul>

    <h3>How it works</h3>
    <p>
      Encoding groups your bytes into 6-bit chunks and maps each to a character
      from A–Z, a–z, 0–9, plus <code>+</code> and <code>/</code>, padding the end
      with <code>=</code>. The result is about a third larger than the original -
      Base64 is for safe transport, not compression. Decoding reverses the
      process. This tool encodes text as UTF-8 first, so it handles any language
      correctly.
    </p>

    <p>
      All encoding and decoding happens in your browser; nothing is sent anywhere.
      Working with web addresses instead? The{' '}
      <a href="/tool/url-encoder-decoder">URL Encoder &amp; Decoder</a> handles
      percent-encoding.
    </p>
  </>
);
