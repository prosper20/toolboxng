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
  <nav aria-label="Breadcrumb" className="text-sm text-neutral-600">
    <ol className="flex flex-wrap items-center gap-2">
      {props.crumbs.map((crumb, idx) => (
        <li key={crumb.label} className="flex items-center gap-2">
          {idx > 0 ? <span aria-hidden="true">/</span> : null}
          {crumb.href ? (
            <Link href={crumb.href} className="hover:text-neutral-900">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-neutral-900">{crumb.label}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);
