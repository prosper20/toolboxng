/**
 * Long-form SEO body for the Click-to-Call & SMS Link Generator tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A click-to-call link lets anyone dial your number with a single tap, and a
      click-to-SMS link opens a text message - often with the message already
      typed for them. Both use the standard <code>tel:</code> and{' '}
      <code>sms:</code> URL schemes that every smartphone understands, so they
      work in websites, emails, ads, and QR codes without any app or service.
    </p>

    <h3>Where these links are useful</h3>
    <ul>
      <li>
        <strong>"Call now" buttons</strong> - put a <code>tel:</code> link on your
        contact page or landing page so mobile visitors reach you instantly.
      </li>
      <li>
        <strong>Google &amp; social ads</strong> - drive calls directly from a
        campaign instead of a form.
      </li>
      <li>
        <strong>SMS keywords &amp; orders</strong> - share an <code>sms:</code>{' '}
        link with a prefilled body like "ORDER" so customers just hit send.
      </li>
      <li>
        <strong>Email signatures</strong> - make your phone number tappable for
        anyone reading on a phone.
      </li>
    </ul>

    <h3>How to build your link</h3>
    <p>
      Pick <strong>Call link</strong> or <strong>SMS link</strong>, choose the
      country, and enter the phone number in international format (digits only -
      for a Nigerian number like 0803 123 4567, select Nigeria and type
      8031234567). For SMS you can add an optional prefilled message. Copy the
      generated link and paste it into your site's button, your email, or anywhere
      that accepts a URL.
    </p>

    <h3>How to use the link in HTML</h3>
    <p>
      Wrap the link in an anchor tag, for example{' '}
      <code>&lt;a href="tel:+2348031234567"&gt;Call us&lt;/a&gt;</code> or{' '}
      <code>&lt;a href="sms:+2348031234567?body=ORDER"&gt;Text us&lt;/a&gt;</code>.
      On desktop, a <code>tel:</code> link may open a calling app like Skype; on a
      phone it opens the dialler directly.
    </p>

    <p>
      The link is assembled entirely in your browser - nothing is uploaded.
      Prefer chatting on WhatsApp? Try the{' '}
      <a href="/tool/whatsapp-link-generator">WhatsApp Link Generator</a> instead.
    </p>
  </>
);
