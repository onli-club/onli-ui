/**
 * Single source of truth for color. Components and apps use SEMANTIC names only;
 * primitives exist so future themes (dark) remap semantics without touching consumers.
 */

/** Pure black, which `ink` is not: the logo's black and the heat ramp's top step. */
export const black = "#000000";

export const primitives = {
  blue: {
    50: "#F0F5FE",
    100: "#E6EEFD",
    300: "#8FB4F8",
    400: "#5890F0",
    600: "#005BEA",
    700: "#0050CF",
    800: "#0044B0",
    900: "#003D9E",
  },
  grey: {
    100: "#F2F2F3",
    200: "#EDEDF0",
    300: "#DFDFE3",
    400: "#C4C4CA",
    500: "#9A9AA2",
    600: "#85858D",
    700: "#66666E",
    800: "#45454B",
  },
  red: {
    100: "#FCE9E7",
    600: "#D92B20",
    700: "#B3231A",
  },
  // Gamification only, as are steel, violet, bronze and amber below. The rarity ladder players
  // already read is grey -> green -> blue -> gold, so steel and violet exist purely to complete
  // it; amber doubles as the gold.
  green: {
    500: "#3B7D62",
    700: "#1A4F40",
  },
  steel: {
    500: "#4A7CB5",
    600: "#2F6098",
    700: "#264E7C",
  },
  violet: {
    500: "#7A56B5",
  },
  bronze: {
    500: "#B4763C",
  },
  amber: {
    600: "#B87B23",
    800: "#6F4712",
  },
} as const;

export const semantic = {
  // surfaces
  paper: primitives.grey[100],
  surface: "#FFFFFF",
  "surface-sunken": primitives.grey[200],
  // A hover adds, never subtracts (BRANDING.md §13.1): a row inside a white card takes a pale
  // Club Blue wash, never the paper's grey, and goes one step deeper under the finger.
  "surface-hover": "#EBF2FE",
  "surface-press": "#DCE8FD",
  // white composited with ink at 5% and 10%: the web panels' hovers on a white fill
  "surface-solid-hover": "#F2F2F2",
  "surface-solid-press": "#E6E6E6",

  // text
  ink: "#111113",
  // a black pill under the pointer, then under the finger
  "ink-hover": "#1F1F23",
  "ink-press": black,
  "ink-secondary": primitives.grey[800],
  "ink-muted": primitives.grey[700],
  "ink-faint": primitives.grey[500],
  "ink-inverse": "#FFFFFF",
  // secondary text and glyphs on black: 7.8:1
  "ink-inverse-muted": "rgba(255, 255, 255, 0.62)",
  // the dock's idle places on black: 11.4:1 on ink
  "ink-inverse-soft": "#C9C9CF",

  // borders
  line: "#DCDCE1",
  "line-strong": "#C8C8CE",
  // the 1px edge a white card or row on the paper gains under the pointer
  "line-hover": primitives.grey[400],
  // text-field boundary: 3.7:1 on white (WCAG 1.4.11 asks 3:1)
  "line-input": primitives.grey[600],
  focus: primitives.blue[600],
  // the focus ring on black and on photos, where Club Blue does not show (on blue it is white)
  "focus-on-ink": "#4D8DFF",

  // brand
  brand: primitives.blue[600],
  "brand-strong": primitives.blue[700],
  "brand-deep": primitives.blue[800],
  "brand-subtle": primitives.blue[100],
  "brand-faint": primitives.blue[50],
  // the edge of a hovered orb
  "brand-edge": "#B3CDF8",
  "on-brand": "#FFFFFF",

  // activity heat ramp (contribution grid); level 0 uses surface-sunken. heat-1 stays ≥3:1
  // against the white card so a one-action day is visible.
  "heat-1": primitives.blue[400],
  "heat-2": primitives.blue[600],
  "heat-3": primitives.blue[900],
  "heat-4": black,

  // status
  danger: primitives.red[600],
  "danger-strong": primitives.red[700],
  "danger-subtle": primitives.red[100],
  // the danger pill: white on this edge, `danger-subtle` under the pointer, this when pressed
  "danger-edge": "#F2C2BC",
  "danger-press": "#FDE1DC",
  like: primitives.blue[600],
  success: "#1A7F37",

  /**
   * Badge rarity. Deliberately NOT the brand ramp: rarity is read fastest in the colours
   * games already taught everyone — grey, green, blue, gold — and a badge 90% of members
   * hold must not share a hue with one 1% hold.
   *
   * One triple per tier, spent by the fallback medal: `-bg` is the SOLID face, `-line` the darker
   * rim around it, `-ink` the glyph sitting on that face. Solid, not tinted: an outlined medal on a
   * light face reads as washed out next to the game badges this ladder borrows from (Himanshu,
   * 2026-09-08). Every face is therefore dark enough to carry a white glyph at 3:1 or better —
   * that constraint, not brightness, is what picks each value.
   */
  "rarity-common-bg": primitives.grey[600],
  "rarity-common-line": primitives.grey[700],
  "rarity-common-ink": "#FFFFFF",
  "rarity-uncommon-bg": primitives.green[500],
  "rarity-uncommon-line": primitives.green[700],
  "rarity-uncommon-ink": "#FFFFFF",
  "rarity-rare-bg": primitives.steel[500],
  "rarity-rare-line": primitives.steel[700],
  "rarity-rare-ink": "#FFFFFF",
  "rarity-legendary-bg": primitives.amber[600],
  "rarity-legendary-line": primitives.amber[800],
  "rarity-legendary-ink": "#FFFFFF",

  /**
   * The six rungs of the standing ladder, Beginner to Master, as the spectrum climbs: yellow to
   * Club Blue. Fills only (the climb chart, the rank ring, the roadmap's nodes); a rank name is
   * always `ink`. The rank insignia keep their own hues (rank-art.ts).
   */
  "rank-1": "#F7D117",
  "rank-2": "#EE8B3B",
  "rank-3": "#E8557A",
  "rank-4": "#9C8CF0",
  "rank-5": "#4F86F2",
  "rank-6": primitives.blue[600],

  overlay: "rgba(0, 0, 0, 0.5)",
} as const;

export type SemanticColor = keyof typeof semantic;

/** A rung of the six-rung ladder the kit draws, Beginner (1) to Master (6): `rank-${step}`. */
export type RankStep = 1 | 2 | 3 | 4 | 5 | 6;

export const rankColor = (step: RankStep) => semantic[`rank-${step}`];

/**
 * The brand spectrum, for progress moments only (rank, streak, the climb, a course's road) and
 * never behind text: 31 stops evenly along its length, passing through the six rank colours at
 * every sixth stop, so it always ends in Club Blue. `at` is in percent of the length.
 */
const SPECTRUM_STOPS = [
  "#F7D117",
  "#F6C622",
  "#F5BA2A",
  "#F4AE30",
  "#F2A335",
  "#F09738",
  "#EE8B3B",
  "#ED834A",
  "#EC7B57",
  "#EB7261",
  "#EA696A",
  "#E96073",
  "#E8557A",
  "#DD638F",
  "#D26EA3",
  "#C677B6",
  "#B97FCA",
  "#AB86DD",
  "#9C8CF0",
  "#918BF0",
  "#858BF1",
  "#798AF1",
  "#6C89F1",
  "#5E87F2",
  "#4F86F2",
  "#457FF1",
  "#3B79F0",
  "#3072EE",
  "#246AED",
  "#1663EB",
  "#005BEA",
] as const;

export const spectrum = SPECTRUM_STOPS.map((color, i) => ({
  color,
  at: Number(((i * 100) / (SPECTRUM_STOPS.length - 1)).toFixed(2)),
}));
