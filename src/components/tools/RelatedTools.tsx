import type { ToolConfig } from '@/utils/tools/types';
import { getRelatedTools } from '@/utils/tools/lookup';
import { ToolGrid } from '@/components/tools/ToolGrid';

/**
 * Renders up to 4 sibling tools from the same category. Hidden entirely when
 * there are no related tools (e.g. the only tool in its category).
 */
export const RelatedTools = (props: { tool: ToolConfig }) => {
  const related = getRelatedTools(props.tool.category, props.tool.slug);
  if (related.length === 0) {
    return null;
  }
  return (
    <section className="mt-16">
      <h2 className="text-[28px] font-semibold tracking-tight text-ink">Related tools</h2>
      <div className="mt-6">
        <ToolGrid tools={related} />
      </div>
    </section>
  );
};
