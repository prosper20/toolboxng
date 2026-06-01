import type { ToolConfig } from '@/utils/tools/types';
import { ToolCard } from '@/components/tools/ToolCard';

/**
 * Responsive grid of ToolCards. Empty arrays render an unobtrusive empty state
 * so callers don't have to guard the prop.
 */
export const ToolGrid = (props: { tools: ToolConfig[]; emptyMessage?: string }) => {
  if (props.tools.length === 0) {
    return (
      <p className="rounded-2xl border border-line bg-surface px-6 py-10 text-center text-[13px] text-ink-3">
        {props.emptyMessage ?? 'No tools found.'}
      </p>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {props.tools.map((tool) => (
        <ToolCard key={tool.slug} tool={tool} />
      ))}
    </div>
  );
};
