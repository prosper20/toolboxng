import Link from 'next/link';
import type { ToolConfig } from '@/utils/tools/types';
import { CATEGORIES } from '@/utils/tools/categories';

/**
 * Card representing a single tool in grids and lists. Whole card is clickable.
 */
export const ToolCard = (props: { tool: ToolConfig }) => {
  const category = CATEGORIES[props.tool.category];
  return (
    <Link
      href={`/tool/${props.tool.slug}`}
      className="group block rounded-lg border border-neutral-200 bg-white p-5 transition hover:border-neutral-900 hover:shadow-sm"
    >
      <div className="mb-3 flex items-center gap-2 text-2xl" aria-hidden="true">
        {props.tool.icon ?? category.icon}
      </div>
      <h3 className="text-base font-semibold text-neutral-900 group-hover:underline">
        {props.tool.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-neutral-600">{props.tool.description}</p>
      <p className="mt-3 text-xs font-medium text-neutral-500">{category.label}</p>
    </Link>
  );
};
