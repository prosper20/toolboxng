/**
 * Wrapper for long-form SEO content that sits below the interactive tool. Adds
 * prose-friendly typography and the section heading.
 */
export const ToolSEOContent = (props: { title?: string; children: React.ReactNode }) => (
  <section className="mt-12">
    <h2 className="text-2xl font-bold text-neutral-900">{props.title ?? 'About this tool'}</h2>
    <div className="mt-4 space-y-4 text-base leading-relaxed text-neutral-700 [&_a]:font-medium [&_a]:text-neutral-900 [&_a]:underline [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-neutral-900 [&_li]:mt-1 [&_strong]:text-neutral-900 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">
      {props.children}
    </div>
  </section>
);
