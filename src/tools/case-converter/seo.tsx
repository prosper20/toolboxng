/**
 * Long-form SEO body for the Case Converter tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A case converter instantly rewrites your text in a different letter case -
      no retyping, no holding Shift. Paste a sentence and switch between{' '}
      <strong>UPPERCASE</strong>, <strong>lowercase</strong>,{' '}
      <strong>Title Case</strong>, <strong>Sentence case</strong>, and developer
      formats like <strong>camelCase</strong>, <strong>snake_case</strong>, and{' '}
      <strong>kebab-case</strong> with one click.
    </p>

    <h3>When you'd use each case</h3>
    <ul>
      <li>
        <strong>Title Case</strong> - headlines, article titles, and headings.
      </li>
      <li>
        <strong>Sentence case</strong> - fixing text that was typed in all caps by
        mistake.
      </li>
      <li>
        <strong>UPPERCASE / lowercase</strong> - emphasis, or normalising data
        before comparison.
      </li>
      <li>
        <strong>camelCase / snake_case / kebab-case</strong> - variable names,
        database columns, file names, and URL slugs.
      </li>
    </ul>

    <h3>How it works</h3>
    <p>
      Type or paste your text, choose a case, and copy the result. Title Case
      capitalises the first letter of every word; Sentence case capitalises only
      the first letter after each full stop, question mark, or exclamation mark.
      The programmer cases strip punctuation and join the words with the right
      separator, so "User First Name" becomes <code>userFirstName</code>,{' '}
      <code>user_first_name</code>, or <code>user-first-name</code>.
    </p>

    <p>
      All conversion runs in your browser - nothing is uploaded. Want to check the
      length of your text afterwards? Use the{' '}
      <a href="/tool/word-counter">Word &amp; Character Counter</a>.
    </p>
  </>
);
