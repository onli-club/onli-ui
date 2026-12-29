/**
 * Pills and circles (onli-ui/docs/BRANDING.md §11): controls, chips and tags are `full`, cards
 * `xl`, the tiles inside them `lg`, menus and popovers `lg`, dialogs `xl`.
 */
export const radii = {
  none: 0,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

/**
 * The distances anything stands from anything else, inside it or beside it (docs/RULES.md →
 * Spacing). Not Tailwind's own scale cut down: `@onli/ui/rules` holds an app to them.
 */
export const spaces = [0, 1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 40, 48] as const;

/** An icon's sizes, from beside 13px words to an empty place's (docs/RULES.md, 10). */
export const iconSizes = [14, 16, 18, 20, 22, 24, 28] as const;
export type IconSize = (typeof iconSizes)[number];

/**
 * `card` lifts the segmented indicator; `pop` floats a menu, a popover or a dialog; `float` lifts
 * the dock off the page. `hover` lifts a white tile that is one link off the paper under the
 * pointer; `pill-ink` and `pill-brand` sit under a black or a blue pill under the pointer (not
 * `ink` or `brand`: a shadow named after a colour would compile as Tailwind's shadow-colour
 * utility too); `none` takes a hover's shadow away again under the finger.
 */
export const shadows = {
  none: "0 0 #0000",
  card: "0 1px 2px rgba(0, 0, 0, 0.06)",
  pop: "0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06)",
  float:
    "0 1px 2px rgba(10, 10, 10, 0.08), 0 8px 24px rgba(10, 10, 10, 0.14), 0 24px 48px rgba(10, 10, 10, 0.12)",
  hover: "0 1px 2px rgba(10, 10, 10, 0.06), 0 6px 18px rgba(10, 10, 10, 0.09)",
  "pill-ink": "0 2px 8px rgba(10, 10, 10, 0.22)",
  "pill-brand": "0 2px 8px rgba(0, 91, 234, 0.32)",
} as const;

/** Content column widths (px) for centered desktop layouts. */
export const layout = {
  reading: 760,
  modal: 440,
  sidebar: 264,
  rail: 300,
  // sidebar + main column + right rail, centered as one block on wide screens
  shell: 1384,
} as const;
