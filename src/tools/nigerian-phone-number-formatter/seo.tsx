/**
 * Long-form SEO body for the Nigerian Phone Number Formatter tool.
 */
export const SeoContent = () => (
  <>
    <p>
      This tool cleans up and converts Nigerian phone numbers between the{' '}
      <strong>local format</strong> (0803 123 4567), the{' '}
      <strong>international format</strong> (+234 803 123 4567), and the{' '}
      <strong>E.164 format</strong> (+2348031234567) that apps and APIs expect.
      Paste a number in any of those shapes and it normalises all three — and
      tells you the likely <strong>network operator</strong>.
    </p>

    <h3>Why the format matters</h3>
    <ul>
      <li>
        <strong>Saving contacts</strong> — store numbers in +234 form so they work
        when you travel or message from abroad.
      </li>
      <li>
        <strong>SMS &amp; payment APIs</strong> — services like bulk SMS and
        gateways require the E.164 form (+234…) with no leading zero.
      </li>
      <li>
        <strong>Spreadsheets &amp; CRMs</strong> — a consistent format keeps your
        contact list clean and de-duplicated.
      </li>
    </ul>

    <h3>Local, international, and E.164</h3>
    <p>
      A Nigerian mobile number has 10 significant digits. Locally it's written
      with a leading 0 (<code>0803…</code>). Internationally the 0 is replaced
      with the country code +234. E.164 is the same as the international form but
      with no spaces — the canonical machine format. This tool strips spaces,
      dashes, and brackets and rebuilds each version correctly.
    </p>

    <h3>Network detection</h3>
    <p>
      The operator is inferred from the number's prefix (for example 0803 and 0703
      are MTN; 0805 is Glo; 0802 is Airtel; 0809 is 9mobile). Note that numbers
      can be ported between networks, so the original prefix isn't a guarantee of
      the current carrier.
    </p>

    <p>
      Everything runs in your browser — numbers are never uploaded. Building a chat
      link from a number? Try the{' '}
      <a href="/tool/whatsapp-link-generator">WhatsApp Link Generator</a>.
    </p>
  </>
);
