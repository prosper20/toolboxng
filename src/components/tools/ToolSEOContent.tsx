/**
 * Wrapper for long-form SEO content that sits below the interactive tool. Adds
 * prose-friendly typography and the section heading.
 */
export const ToolSEOContent = (props: { title?: string; children: React.ReactNode }) => (
  <section className="mt-16">
    <h2 className="text-[28px] font-semibold tracking-tight text-ink">
      {props.title ?? 'About this tool'}
    </h2>
    <div className="mt-6 max-w-3xl space-y-5 text-[16px] leading-[1.7] text-ink-2 [&_a]:font-medium [&_a]:text-brand-strong [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-surface-2 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[14px] [&_h3]:mt-8 [&_h3]:text-[20px] [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3]:text-ink [&_li]:mt-1.5 [&_li]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
      {props.children}
    </div>
  </section>
);
