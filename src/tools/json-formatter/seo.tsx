/**
 * Long-form SEO body for the JSON Formatter & Validator tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A JSON formatter takes messy, minified, or hand-written JSON and{' '}
      <strong>pretty-prints it with clean indentation</strong> so it's easy to
      read - and tells you immediately if it's <strong>invalid</strong>. Paste
      your JSON, pick an indent size, and the formatted result appears beside it.
      Need the opposite? Switch to <strong>Minify</strong> to strip every space
      and newline for the smallest possible payload.
    </p>

    <h3>What it does</h3>
    <ul>
      <li>
        <strong>Beautify</strong> - re-indent JSON with 2 or 4 spaces for
        readability.
      </li>
      <li>
        <strong>Validate</strong> - catch syntax errors (a trailing comma, a
        missing quote) with the exact parser message.
      </li>
      <li>
        <strong>Minify</strong> - collapse JSON to one line to save bandwidth in
        APIs and config files.
      </li>
    </ul>

    <h3>Why valid JSON matters</h3>
    <p>
      JSON is strict: keys must be double-quoted, no trailing commas are allowed,
      and comments aren't permitted. A single misplaced character can break an API
      request or a config file. This tool uses your browser's own JSON parser, so
      what it accepts is exactly what your code will accept - making it a reliable
      way to check a payload before you ship it.
    </p>

    <p>
      Everything runs locally in your browser. Your JSON - which may contain API
      keys or personal data - is never uploaded. To encode a JSON string for a URL
      afterwards, use the{' '}
      <a href="/tool/url-encoder-decoder">URL Encoder &amp; Decoder</a>.
    </p>
  </>
);
