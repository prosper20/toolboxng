import Script from 'next/script';
import { Env } from '@/libs/Env';

/**
 * Renders a single AdSense slot. The outer div reserves vertical space
 * (default 250px) to avoid CLS regardless of whether AdSense renders an ad.
 * Initialisation is done via a deferred <Script> tag rather than useEffect to
 * stay compliant with project conventions.
 *
 * In dev (no NEXT_PUBLIC_ADSENSE_CLIENT) it renders a visible placeholder so
 * layout debugging stays easy.
 */
export const AdSlot = (props: {
  slot: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  minHeight?: number;
  className?: string;
}) => {
  const client = Env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const minHeight = props.minHeight ?? 250;
  const wrapperClass = `w-full ${props.className ?? ''}`;
  const style = { minHeight: `${minHeight}px` };

  if (!client) {
    return (
      <div
        className={`${wrapperClass} flex items-center justify-center rounded-2xl border border-dashed border-line bg-surface-2/40 text-[11px] font-medium uppercase tracking-wider text-ink-4`}
        style={style}
      >
        Ad slot · {props.slot}
      </div>
    );
  }

  return (
    <div className={wrapperClass} style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight: `${minHeight}px` }}
        data-ad-client={client}
        data-ad-slot={props.slot}
        data-ad-format={props.format ?? 'auto'}
        data-full-width-responsive="true"
      />
      <Script id={`ad-init-${props.slot}`} strategy="lazyOnload">
        {`(window.adsbygoogle=window.adsbygoogle||[]).push({});`}
      </Script>
    </div>
  );
};
