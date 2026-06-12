/**
 * Long-form SEO body for the UUID Generator tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A UUID (Universally Unique Identifier) is a 128-bit value used to label
      something uniquely without a central authority handing out IDs. This tool
      generates <strong>version 4 UUIDs</strong> - the random kind - using your
      browser's built-in cryptographic random number generator, so each one is
      effectively guaranteed never to collide with another.
    </p>

    <h3>What UUIDs are used for</h3>
    <ul>
      <li>
        <strong>Database keys</strong> - primary keys that can be created on any
        client without coordinating with the server.
      </li>
      <li>
        <strong>Distributed systems</strong> - request IDs, event IDs, and trace
        IDs that stay unique across many machines.
      </li>
      <li>
        <strong>File &amp; resource names</strong> - guaranteeing two uploads or
        records never clash.
      </li>
      <li>
        <strong>API tokens &amp; correlation IDs</strong> - tagging items for
        logging and debugging.
      </li>
    </ul>

    <h3>About version 4 UUIDs</h3>
    <p>
      A v4 UUID looks like{' '}
      <code>3f2504e0-4f89-41d3-9a0c-0305e82c3301</code>: 32 hexadecimal digits in
      five groups separated by hyphens. 122 of its bits are random, which is so
      large a space that the chance of generating the same one twice is
      negligible. Generate a single ID or a batch, then copy them individually or
      all at once.
    </p>

    <p>
      Generation uses <code>crypto.randomUUID()</code> locally in your browser -
      the IDs are never sent to or recorded by any server.
    </p>
  </>
);
