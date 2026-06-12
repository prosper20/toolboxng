/**
 * Long-form SEO body for the Naira Number to Words tool.
 */
export const SeoContent = () => (
  <>
    <p>
      This tool converts a Naira amount into <strong>words</strong> — the way you
      write it on a cheque or an invoice. Type{' '}
      <code>1,250,000.50</code> and it produces "One million, two hundred and
      fifty thousand naira and fifty kobo only", correctly handling{' '}
      <strong>kobo</strong> and the "only" ending.
    </p>

    <h3>Where you need amounts in words</h3>
    <ul>
      <li>
        <strong>Cheques</strong> — banks require the amount spelled out as well as
        in figures.
      </li>
      <li>
        <strong>Invoices &amp; receipts</strong> — writing the total in words
        prevents tampering and disputes.
      </li>
      <li>
        <strong>Contracts &amp; legal documents</strong> — amounts are stated in
        both numerals and words for clarity.
      </li>
    </ul>

    <h3>How to use it</h3>
    <p>
      Enter the amount with or without commas, and include up to two decimal
      places for kobo. The converter reads the whole-naira part and the kobo part
      separately — so it never loses a kobo to rounding — and spells both out,
      capitalising the first letter and adding "only" as is conventional on
      Nigerian cheques.
    </p>

    <p>
      The conversion runs entirely in your browser. To compute VAT on an invoice
      total first, use the <a href="/tool/vat-calculator">VAT Calculator</a>.
    </p>
  </>
);
