/**
 * Long-form SEO body for the Image Compressor tool.
 */
export const SeoContent = () => (
  <>
    <p>
      An image compressor shrinks the file size of a photo so it loads faster,
      uploads quicker, and fits within size limits — without an obvious drop in
      quality. This tool compresses <strong>JPG, PNG, and WebP</strong> images{' '}
      <strong>entirely in your browser</strong>: your photo is never uploaded to a
      server, so it stays completely private.
    </p>

    <h3>Two ways to compress</h3>
    <ul>
      <li>
        <strong>By quality</strong> — drag a slider and trade a little visual
        quality for a much smaller file.
      </li>
      <li>
        <strong>Target size (KB)</strong> — tell it the maximum size you need (for
        example "under 100 KB" for a portal upload) and it finds the best quality
        that fits.
      </li>
    </ul>

    <h3>When you need it</h3>
    <ul>
      <li>Meeting upload limits on job, exam, or government portals.</li>
      <li>Speeding up a website by serving lighter images.</li>
      <li>Emailing or sharing photos that are too large to send.</li>
    </ul>

    <h3>How it works</h3>
    <p>
      The image is drawn to an in-browser canvas and re-encoded as a JPEG at the
      chosen quality. Because all of this happens on your device, there's no
      waiting for an upload and no copy of your image sitting on someone else's
      server. Very large images are limited only by your device's memory, and
      HEIC files (from some iPhones) need converting to JPG first.
    </p>

    <p>
      Need different dimensions too? Use the{' '}
      <a href="/tool/image-resizer">Image Resizer</a>, or change the format with
      the <a href="/tool/image-converter">Image Converter</a>.
    </p>
  </>
);
