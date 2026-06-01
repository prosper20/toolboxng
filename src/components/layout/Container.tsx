/**
 * Width-constrained wrapper used across pages. Holds the canonical max-width
 * so every section breathes the same way on wide screens.
 */
export const Container = (props: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${props.className ?? ''}`}>
    {props.children}
  </div>
);
