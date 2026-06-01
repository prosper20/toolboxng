import { SITE } from '@/utils/site';

/**
 * Homepage hero — large headline + tagline. No CTA buttons; the search bar
 * below it is the primary action.
 */
export const ToolHero = () => (
  <section className="py-16 text-center sm:py-24">
    <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl">
      {SITE.tagline}
    </h1>
    <p className="mx-auto mt-5 max-w-2xl text-lg text-neutral-700">
      Fast, free, no sign-up. {SITE.name} hosts focused utility tools — pick one and get on with
      your day.
    </p>
  </section>
);
