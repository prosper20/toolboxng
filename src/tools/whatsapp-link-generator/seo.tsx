/**
 * Long-form SEO body for the WhatsApp Link Generator tool. Rendered inside
 * ToolSEOContent below the interactive widget.
 */
export const SeoContent = () => (
  <>
    <p>
      A WhatsApp link generator turns a phone number — plus an optional opening
      message — into a clickable <strong>wa.me</strong> URL. When someone taps
      the link on any device, WhatsApp opens with a draft chat ready to send. No
      one has to save the number first.
    </p>

    <h3>When you'd use a WhatsApp click-to-chat link</h3>
    <ul>
      <li>
        <strong>Customer support</strong> — drop the link on your contact page so
        visitors can reach you with one tap.
      </li>
      <li>
        <strong>Lead capture</strong> — paste the link in a paid ad or social
        post so prospects can DM you directly.
      </li>
      <li>
        <strong>Order updates</strong> — share the link in an order confirmation
        email so buyers can quickly ask follow-up questions.
      </li>
      <li>
        <strong>Personal sharing</strong> — generate a short link for a friend
        whose number you don't want to expose publicly.
      </li>
    </ul>

    <h3>How the generator works</h3>
    <p>
      Pick your country code, type the phone number in international format
      (digits only, no <code>+</code> or spaces), and optionally write a
      starter message. The tool stitches them together into a wa.me URL,
      URL-encodes the message for you, and gives you three actions: copy, open
      in WhatsApp, or share via your device's native share sheet.
    </p>

    <h3>Tips for higher reply rates</h3>
    <ul>
      <li>Keep the prefilled message under 100 characters.</li>
      <li>Open with a clear reason for the message (“Hi, asking about your Lagos delivery times”).</li>
      <li>Never leave the recipient guessing who they're talking to.</li>
    </ul>

    <p>
      Everything runs in your browser. We never see your phone number or
      message — the entire link is built client-side.
    </p>
  </>
);
