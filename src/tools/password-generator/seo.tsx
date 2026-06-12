/**
 * Long-form SEO body for the Password Generator tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A strong password is long and unpredictable. This generator builds random
      passwords using your browser's <strong>cryptographically secure</strong>{' '}
      random number generator — the same source trusted for security keys — and
      lets you control the length and which character types to include.
    </p>

    <h3>What makes a password strong</h3>
    <ul>
      <li>
        <strong>Length first</strong> — every extra character multiplies the
        number of possible combinations. Aim for at least 16.
      </li>
      <li>
        <strong>Variety</strong> — mixing uppercase, lowercase, numbers, and
        symbols widens the character pool.
      </li>
      <li>
        <strong>Randomness</strong> — avoid names, dates, and dictionary words;
        random beats clever every time.
      </li>
      <li>
        <strong>Uniqueness</strong> — never reuse a password across accounts, so
        one breach can't unlock the rest.
      </li>
    </ul>

    <h3>How to use it</h3>
    <p>
      Drag the length slider, tick the character types you want, and click{' '}
      <strong>Generate password</strong>. The strength bar gives a quick read on
      how robust the result is. Copy it straight into your password manager — the
      safest place to store a long random password you'll never need to memorise.
    </p>

    <p>
      Your password is generated entirely on your device with{' '}
      <code>crypto.getRandomValues</code> and is never transmitted, logged, or
      stored anywhere.
    </p>
  </>
);
