/**
 * Long-form SEO body for the HEX to RGB Color Converter tool.
 */
export const SeoContent = () => (
  <>
    <p>
      This colour converter turns a <strong>HEX</strong> code into{' '}
      <strong>RGB</strong> and <strong>HSL</strong> values, and lets you pick a
      colour visually. Designers and developers use it to move a colour between
      the formats different tools expect — a hex code for CSS, RGB for design
      apps, HSL for adjusting lightness and saturation.
    </p>

    <h3>The three formats</h3>
    <ul>
      <li>
        <strong>HEX</strong> — a six-digit code like <code>#22c55e</code>, common
        in CSS and design handoffs.
      </li>
      <li>
        <strong>RGB</strong> — red, green, and blue from 0–255, e.g.{' '}
        <code>rgb(34, 197, 94)</code>.
      </li>
      <li>
        <strong>HSL</strong> — hue, saturation, and lightness, which makes it easy
        to create tints and shades of the same colour.
      </li>
    </ul>

    <h3>How HEX and RGB relate</h3>
    <p>
      A hex colour is just RGB written in base 16. The first two digits are red,
      the next two green, the last two blue — so <code>#22c55e</code> is red 0x22
      (34), green 0xc5 (197), blue 0x5e (94). Three-digit shorthand like{' '}
      <code>#2c5</code> expands by doubling each digit. This tool handles both and
      shows the result as a live swatch.
    </p>

    <p>
      Everything is computed in your browser. Pick a colour with the picker or
      type a hex value — the RGB and HSL update instantly.
    </p>
  </>
);
