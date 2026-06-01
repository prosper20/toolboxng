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
      className="group block rounded-2xl border border-line bg-surface p-6 shadow-soft transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover"
    >
      <div className="mb-4 text-2xl" aria-hidden="true">
        {props.tool.icon ?? category.icon}
      </div>
      <h3 className="text-[15px] font-semibold tracking-tight text-ink transition-colors group-hover:text-brand">
        {props.tool.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-3">
        {props.tool.description}
      </p>
      <p className="mt-4 text-[11px] font-medium uppercase tracking-wider text-ink-4">
        {category.label}
      </p>
    </Link>
  );
};
