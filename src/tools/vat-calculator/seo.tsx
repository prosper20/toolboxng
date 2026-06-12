/**
 * Long-form SEO body for the VAT Calculator tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A VAT calculator works out Value Added Tax on a price — either{' '}
      <strong>adding VAT</strong> to a net amount or{' '}
      <strong>removing VAT</strong> from a gross amount to find the original
      price. It defaults to <strong>Nigeria's 7.5% standard rate</strong> but
      accepts any percentage, so it works for the UK (20%), South Africa (15%),
      the EU, and anywhere else.
    </p>

    <h3>Add VAT vs remove VAT</h3>
    <ul>
      <li>
        <strong>Add VAT</strong> — you have a price before tax and want the final
        amount a customer pays. The calculator shows the net, the VAT, and the
        gross total.
      </li>
      <li>
        <strong>Remove VAT</strong> — you have a VAT-inclusive total (say, off a
        receipt) and want to know the tax portion and the original net price.
      </li>
    </ul>

    <h3>How VAT is calculated</h3>
    <p>
      To add VAT, multiply the net amount by the rate: at 7.5%, ₦10,000 × 0.075 =
      ₦750 VAT, giving a gross of ₦10,750. To remove VAT, divide the gross by
      (1 + rate): ₦10,750 ÷ 1.075 = ₦10,000 net, so the VAT was ₦750. Removing VAT
      is <em>not</em> the same as subtracting 7.5% from the gross — a common
      mistake this calculator avoids.
    </p>

    <h3>Who needs this</h3>
    <ul>
      <li>Small businesses pricing goods and issuing VAT invoices.</li>
      <li>Freelancers and vendors quoting clients tax-inclusive or tax-exclusive prices.</li>
      <li>Anyone checking the VAT portion of a bill or receipt.</li>
    </ul>

    <p>
      All figures are calculated in your browser. For quick percentage maths
      beyond tax, try the{' '}
      <a href="/tool/percentage-calculator">Percentage Calculator</a>.
    </p>
  </>
);
