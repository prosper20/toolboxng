import type { ToolConfig } from '@/utils/tools/types';
import { CATEGORIES } from '@/utils/tools/categories';

/**
 * Title + description block shown at the top of every tool page, below the
 * breadcrumbs and above the interactive widget.
 */
export const ToolHeader = (props: { tool: ToolConfig }) => {
  const category = CATEGORIES[props.tool.category];
  return (
    <div className="mb-8">
      <p className="mb-3 text-sm font-medium text-neutral-600">
        {category.icon} {category.label}
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        {props.tool.title}
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-neutral-700">{props.tool.description}</p>
    </div>
  );
};
