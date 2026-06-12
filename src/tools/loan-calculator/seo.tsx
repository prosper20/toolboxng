/**
 * Long-form SEO body for the Loan / EMI Calculator tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A loan calculator works out your <strong>monthly repayment (EMI)</strong> on
      a loan, plus the <strong>total interest</strong> you'll pay over its life.
      Enter the amount you're borrowing, the annual interest rate, and the term in
      years — the calculator shows what you'll pay each month and what the loan
      costs in total.
    </p>

    <h3>What an EMI is</h3>
    <p>
      EMI stands for Equated Monthly Instalment — a fixed amount you pay every
      month until the loan is cleared. Early payments are mostly interest; later
      ones are mostly principal, but the monthly figure stays the same. This makes
      budgeting predictable.
    </p>

    <h3>How it's calculated</h3>
    <p>
      The standard formula is{' '}
      <code>EMI = P · r · (1 + r)ⁿ / ((1 + r)ⁿ − 1)</code>, where <code>P</code>{' '}
      is the principal, <code>r</code> is the monthly interest rate (annual rate ÷
      12 ÷ 100), and <code>n</code> is the number of months. The calculator does
      this for you and also totals the interest so you can see the true cost of
      borrowing.
    </p>

    <h3>Tips before you borrow</h3>
    <ul>
      <li>Compare the total repaid, not just the monthly figure — a longer term lowers the monthly payment but raises total interest.</li>
      <li>Even a small drop in the interest rate can save a lot over the full term.</li>
      <li>Check whether the quoted rate is reducing-balance (as used here) or flat, as flat rates cost more than they appear.</li>
    </ul>

    <p>
      All figures are estimates calculated in your browser. Need the tax on a
      purchase instead? Use the <a href="/tool/vat-calculator">VAT Calculator</a>.
    </p>
  </>
);
