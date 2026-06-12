/**
 * Long-form SEO body for the Hash Generator tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A hash function turns any input into a fixed-length string of characters
      that uniquely fingerprints the data. This tool computes{' '}
      <strong>SHA-256, SHA-1, SHA-384, and SHA-512</strong> hashes of your text
      live as you type, using your browser's Web Crypto API. The same input always
      produces the same hash, and even a one-character change produces a
      completely different result.
    </p>

    <h3>Common uses for hashes</h3>
    <ul>
      <li>
        <strong>Integrity checks</strong> - verify a file or message hasn't been
        altered by comparing hashes.
      </li>
      <li>
        <strong>Checksums</strong> - confirm a download matches the publisher's
        published SHA-256.
      </li>
      <li>
        <strong>Deduplication &amp; caching</strong> - use a hash as a stable key
        for identical content.
      </li>
      <li>
        <strong>Signatures &amp; tokens</strong> - hashing is a building block of
        digital signatures and HMACs.
      </li>
    </ul>

    <h3>Which algorithm should I use?</h3>
    <p>
      <strong>SHA-256</strong> is the modern default - fast, widely supported, and
      considered secure. <strong>SHA-384</strong> and <strong>SHA-512</strong>{' '}
      produce longer digests for higher security margins. <strong>SHA-1</strong>{' '}
      is included for compatibility with legacy systems but is no longer
      considered safe against deliberate collisions, so avoid it for new security
      work. Note that a hash is one-way: you cannot reverse it back to the
      original text.
    </p>

    <p>
      Your text is hashed entirely in your browser via{' '}
      <code>crypto.subtle.digest</code> and is never uploaded.
    </p>
  </>
);
