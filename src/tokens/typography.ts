/**
 * Three families: Nib Pro (serif) for titles and numerals, Garet (sans) for everything read or
 * pressed, Bleur Neue for the web panels' tags. Each token is a weight-specific family name
 * (Android has no synthetic bolding for custom fonts), so never combine a `font-*` family with
 * font-weight utilities — pick the weighted family instead.
 */

export const fontFamilies = {
  display: "NibPro_400Regular",
  "display-bold": "NibPro_600SemiBold",
  body: "Garet_400Regular",
  "body-md": "Garet_440Medium",
  "body-bold": "Garet_480SemiBold",
  tag: "BleurNeue_700Bold",
} as const;

/**
 * The weight each family stands for. Native registers one family per token, so the name
 * carries the weight; web consumers load the real families (`webFontFamilies`), re-point the
 * family tokens at them and apply these weights instead (see src/css/fonts-web.css).
 * Garet's axis runs heavy for its numbers (its 500 stem is Inter's 700), so its weights are
 * picked by stem: 440 and 480 draw as Inter's medium and semibold. Nothing goes above 480.
 */
export const fontWeights = {
  display: 400,
  "display-bold": 600,
  body: 400,
  "body-md": 440,
  "body-bold": 480,
  tag: 700,
} as const;

/** The family each token is on the web. The consumer declares the `@font-face` rules. */
export const webFontFamilies = {
  display: "Nib Pro",
  "display-bold": "Nib Pro",
  body: "Garet",
  "body-md": "Garet",
  "body-bold": "Garet",
  tag: "Bleur Neue",
} as const;

/** [fontSize, lineHeight] in px. Product-sized: body 14, labels 13, captions 12. */
export const fontSizes = {
  "2xs": [11, 14],
  xs: [12, 16],
  sm: [13, 18],
  base: [14, 20],
  lg: [16, 22],
  xl: [18, 24],
  "2xl": [22, 28],
  "3xl": [28, 34],
  "4xl": [36, 40],
  "5xl": [48, 54],
} as const;
