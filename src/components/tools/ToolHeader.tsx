import type { ToolConfig } from '@/utils/tools/types';
import { CATEGORIES } from '@/utils/tools/categories';

/**
 * Title + description block shown at the top of every tool page, below the
 * breadcrumbs and above the interactive widget.
 */
export const ToolHeader = (props: { tool: ToolConfig }) => {
  const category = CATEGORIES[props.tool.category];
  return (
    <div className="mb-10">
      <p className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[12px] font-medium text-brand-strong">
        <span aria-hidden="true">{category.icon}</span>
        {category.label}
      </p>
      <h1 className="text-[36px] font-bold leading-[1.1] tracking-tight text-ink sm:text-[44px]">
        {props.tool.title}
      </h1>
      <p className="mt-4 max-w-2xl text-[19px] leading-relaxed text-ink-3">
        {props.tool.description}
      </p>
    </div>
  );
};
