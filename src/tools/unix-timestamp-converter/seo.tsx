/**
 * Long-form SEO body for the Unix Timestamp Converter tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A Unix timestamp is the number of seconds that have elapsed since{' '}
      <strong>1 January 1970, 00:00:00 UTC</strong> (the "Unix epoch"). It's how
      most databases, APIs, and logs store time. This converter turns a timestamp
      into a human-readable date - in your local time, UTC, and ISO 8601 - and
      converts a date back into a timestamp.
    </p>

    <h3>What it handles</h3>
    <ul>
      <li>
        <strong>Seconds or milliseconds</strong> - paste either; the tool detects
        which based on length (13+ digits is treated as milliseconds).
      </li>
      <li>
        <strong>Local and UTC</strong> - see the moment in your own timezone and
        in UTC side by side.
      </li>
      <li>
        <strong>ISO 8601</strong> - the standard machine-readable format used in
        APIs and JSON.
      </li>
    </ul>

    <h3>Why timestamps are stored in UTC</h3>
    <p>
      A Unix timestamp represents a single instant regardless of timezone, which
      is why systems store and exchange time this way - it sidesteps timezone and
      daylight-saving confusion. The conversion to a local date happens only when
      it's shown to a person. Use the "Use now" button to grab the current
      timestamp instantly.
    </p>

    <p>
      All conversions run in your browser, using your device's timezone for the
      local display. Nothing is sent to a server.
    </p>
  </>
);
