/**
 * Long-form SEO body for the UTM Link Builder tool.
 */
export const SeoContent = () => (
  <>
    <p>
      A UTM link builder adds <strong>tracking parameters</strong> to a URL so
      your analytics tool can tell exactly where a visitor came from. Fill in the
      campaign details and it appends tidy, correctly-encoded{' '}
      <code>utm_*</code> parameters to your link — ready to paste into an ad, an
      email, or a social post.
    </p>

    <h3>What each parameter means</h3>
    <ul>
      <li>
        <strong>utm_source</strong> — where the traffic comes from: google,
        facebook, newsletter.
      </li>
      <li>
        <strong>utm_medium</strong> — the channel type: cpc, social, email,
        banner.
      </li>
      <li>
        <strong>utm_campaign</strong> — the specific campaign: summer_sale,
        launch_2026.
      </li>
      <li>
        <strong>utm_term</strong> and <strong>utm_content</strong> — optional:
        paid keywords, and which link or creative was clicked for A/B tests.
      </li>
    </ul>

    <h3>Why consistency matters</h3>
    <p>
      Analytics treats <code>Facebook</code> and <code>facebook</code> as two
      different sources, which splits your reports. Pick a lower-case convention
      and stick to it across every campaign. This builder URL-encodes spaces and
      symbols for you, so a value like "summer sale" becomes a valid parameter
      automatically.
    </p>

    <p>
      The link is assembled in your browser using the standard URL API; nothing is
      sent anywhere. To shorten or encode part of the link further, see the{' '}
      <a href="/tool/url-encoder-decoder">URL Encoder &amp; Decoder</a>.
    </p>
  </>
);
