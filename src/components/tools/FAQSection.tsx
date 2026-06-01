import type { FaqItem } from '@/utils/tools/types';

/**
 * FAQ block. Uses native <details> so it works without JS and gets free
 * accessibility. Pass the same array that's mirrored into the FAQPage JSON-LD
 * to keep schema and rendering in sync.
 */
export const FAQSection = (props: { items: FaqItem[] }) => {
  if (props.items.length === 0) {
    return null;
  }
  return (
    <section className="mt-16">
      <h2 className="text-[28px] font-semibold tracking-tight text-ink">
        Frequently asked questions
      </h2>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {props.items.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="cursor-pointer list-none text-[16px] font-medium text-ink marker:hidden">
              <span className="flex items-start justify-between gap-6">
                <span className="leading-relaxed">{item.q}</span>
                <span
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-ink-4 transition-transform duration-200 group-open:rotate-45"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-3">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};
