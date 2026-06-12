/**
 * Maps a placement key to its numeric AdSense ad-unit ID.
 * Fill each value from AdSense → Ads → By ad unit → <unit> → the
 * `data-ad-slot` number. An empty string means the unit is not yet created,
 * so the `AdSlot` renders its placeholder instead of broken ad code.
 */
export const AD_SLOTS = {
  'homepage-bottom': '',
  'tool-rail-left': '',
  'tool-rail-right': '',
  'tool-below': '',
  'seo-mid': '',
  'above-footer': '',
} as const satisfies Record<string, string>;

export type AdSlotKey = keyof typeof AD_SLOTS;
