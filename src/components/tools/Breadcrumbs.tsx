import Link from 'next/link';

type Crumb = {
  label: string;
  href?: string;
};

/**
 * Inline breadcrumb trail. Pass the active page WITHOUT an href; intermediate
 * crumbs WITH an href. Renders an ordered list with chevron separators.
 */
export const Breadcrumbs = (props: { crumbs: Crumb[] }) => (
  <nav aria-label="Breadcrumb" className="text-[13px] text-ink-3">
    <ol className="flex flex-wrap items-center gap-2">
      {props.crumbs.map((crumb, idx) => (
        <li key={crumb.label} className="flex items-center gap-2">
          {idx > 0 ? (
            <span aria-hidden="true" className="text-ink-4">
              ›
            </span>
          ) : null}
          {crumb.href ? (
            <Link
              href={crumb.href}
              className="transition-colors hover:text-brand"
            >
              {crumb.label}
            </Link>
          ) : (
            <span className="text-ink">{crumb.label}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);
