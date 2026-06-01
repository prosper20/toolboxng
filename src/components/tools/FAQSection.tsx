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
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-neutral-900">Frequently asked questions</h2>
      <div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
        {props.items.map((item) => (
          <details key={item.q} className="group py-4">
            <summary className="cursor-pointer list-none text-base font-medium text-neutral-900 marker:hidden">
              <span className="flex items-start justify-between gap-4">
                <span>{item.q}</span>
                <span aria-hidden="true" className="text-neutral-500 transition group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-neutral-700">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};
