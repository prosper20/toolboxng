/**
 * Long-form SEO body for the Image Converter tool.
 */
export const SeoContent = () => (
  <>
    <p>
      An image converter changes a picture from one format to another —{' '}
      <strong>PNG to JPG</strong>, <strong>JPG to PNG</strong>, or either to{' '}
      <strong>WebP</strong>. This tool converts images <strong>in your browser</strong>,
      so your file is never uploaded and stays private.
    </p>

    <h3>Which format should you use?</h3>
    <ul>
      <li>
        <strong>JPG</strong> — best for photographs; small files, no transparency.
      </li>
      <li>
        <strong>PNG</strong> — best for logos, screenshots, and graphics that need
        a transparent background or sharp edges.
      </li>
      <li>
        <strong>WebP</strong> — modern format that's smaller than both at similar
        quality; ideal for fast websites.
      </li>
    </ul>

    <h3>Common conversions</h3>
    <ul>
      <li><strong>PNG to JPG</strong> — shrink a heavy screenshot for email or upload.</li>
      <li><strong>JPG to PNG</strong> — when a system requires PNG, or before editing.</li>
      <li><strong>To WebP</strong> — to serve lighter images on a website.</li>
    </ul>

    <p>
      The image is decoded and re-encoded to your chosen format on a canvas in
      your browser. Note that converting a transparent PNG to JPG fills
      transparency with a background, since JPG has no alpha channel. To shrink
      the result, use the <a href="/tool/image-compressor">Image Compressor</a>;
      to change dimensions, use the{' '}
      <a href="/tool/image-resizer">Image Resizer</a>.
    </p>
  </>
);
