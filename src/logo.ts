import { black, semantic } from "./tokens/colors";

/**
 * The Onli logo, from the supplied artwork (Brand Assets/Logos/SVG/Artboard 1.svg): the
 * wordmark and the spark over its "i". One SVG string, flat fills, no `<defs>` and no ids, like
 * the badge art: onli-app draws it through `SvgXml`, the web panels as a data-URI `<img>`.
 */

const WORDMARK =
  "M307.31,158.07h-29.34v-86.81h29.34v86.81ZM266.75,158.07h-29.34V37.26h29.34v120.81ZM176.32,70.74c5.75-5.75,12.68-8.63,20.8-8.63s15.04,2.85,20.8,8.54c5.75,5.7,8.63,12.63,8.63,20.8v66.62h-29.34v-66.62h-29.34c0-8.17,2.82-15.07,8.46-20.71ZM138.52,62.11h29.34v95.96h-29.34V62.11ZM101.24,129.42v-38.66h-36.24v38.66h36.24ZM83.12,62.11c13.12,0,24.3,4.63,33.57,13.89,9.26,9.26,13.89,20.45,13.89,33.57v1.04c0,13.12-4.63,24.31-13.89,33.57-9.26,9.26-20.45,13.89-33.57,13.89s-24.31-4.63-33.57-13.89c-9.26-9.26-13.89-20.45-13.89-33.57v-1.04c0-8.63,2.13-16.6,6.39-23.9,4.26-7.31,10.01-13.06,17.26-17.26,7.25-4.2,15.19-6.3,23.82-6.3Z";

const SPARK =
  "M297.49,41.52c-11.29,1.53-18.01-4.39-19.5-4.08-2.77.58,3.84,6.42,4.23,10.62.49,5.29-5.51,10.8-9.84,14.02h0s0,0,0,0c-.19.14-.38.28-.56.41-1.55,1.37.19,2.93,1.82,2.02h.02c9.11-5.18,18.84-8.42,29.54-5.83,1.04.25,3.41,1.28,4.21.61,2.36-1.96-6.98-6.02.5-15.22,2.13-2.62,33.81-25.86,8.53-10.64-5.41,3.26-12.26,7.06-18.95,8.08";

/**
 * The two paths' exact bounding box (curve extrema included, rounded outwards to 0.01), not
 * the source artboard, which pads the artwork: a logo set 24px tall is 24px of artwork.
 */
const BOX = { x: 35.66, y: 28.29, width: 290.52, height: 129.78 };

/** Width over height: a logo `h` tall is `h * LOGO_ASPECT` wide. */
export const LOGO_ASPECT = BOX.width / BOX.height;

/** The guideline's approved colourways, added as they are used. */
const TONES = {
  /** All black. */
  ink: { wordmark: black, spark: black },
  /** Black with the blue spark. */
  "ink-spark": { wordmark: black, spark: semantic.brand },
} as const;

export type LogoTone = keyof typeof TONES;

export function logoSvg(tone: LogoTone): string {
  const t = TONES[tone];
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${BOX.x} ${BOX.y} ${BOX.width} ${BOX.height}">` +
    `<path fill="${t.wordmark}" d="${WORDMARK}"/>` +
    `<path fill="${t.spark}" fill-rule="evenodd" d="${SPARK}"/></svg>`
  );
}

/** The same SVG as a URI for a web `<img>`, so a panel never injects the markup. */
export function logoDataUri(tone: LogoTone): string {
  return `data:image/svg+xml,${encodeURIComponent(logoSvg(tone))}`;
}
