import { SITE } from '@/utils/site';

/**
 * Homepage hero — large headline + tagline. No CTA buttons; the search bar
 * below it is the primary action.
 */
export const ToolHero = () => (
  <section className="py-20 text-center sm:py-28">
    <h1 className="mx-auto max-w-3xl text-[40px] font-bold leading-[1.08] tracking-tight text-ink sm:text-[56px]">
      {SITE.tagline}
    </h1>
    <p className="mx-auto mt-6 max-w-xl text-[19px] leading-relaxed text-ink-3">
      Fast, free, no sign-up. {SITE.name} hosts focused utility tools — pick one and get on with
      your day.
    </p>
  </section>
);
