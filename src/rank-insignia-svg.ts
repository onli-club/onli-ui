import { hexagon, isRankKey, rankGlyph, rankPlate, SIZE } from "./rank-art";

/**
 * A rank emblem as one SVG string (BRANDING.md §17): a rounded hexagon with a lit rim, a soft
 * top-lit face and the brand's pictogram embossed on it, over a soft shadow. A string rather than
 * a styled box, so a CSS-painted fill can never lag the tokens; this cannot.
 *
 * The frame is a hexagon because a badge is a disc: standing and badges must not be mistaken for
 * each other. Every rung wears the same plate, so what changes from rung to rung is the colour and
 * the pictogram, never the plaque.
 *
 * Unlike a badge medal this one needs gradients, so it carries a `<defs>` block: the gradient ids
 * are unique to each call (a counter), so two emblems inline in one document can never resolve to
 * each other's definitions, which is what broke the first gradient version (duplicate ids resolving
 * to whichever the document saw first). It uses no filter, so react-native-svg draws it the same as
 * a browser: the soft shadows are stacked translucent hexagons, not a blur.
 */

let issued = 0;

/** A shadow layer: a hexagon dropped `down` units, in black at `opacity`, fattened by `width`. */
const shadow = (down: number, width: number, opacity: number) =>
  `<polygon points="${hexagon(40)}" transform="translate(0 ${down})" fill="#000" fill-opacity="${opacity}" ` +
  `stroke="#000" stroke-opacity="${opacity}" stroke-width="${width}" stroke-linejoin="round"/>`;

const plate = (r: number, width: number, fill: string) =>
  `<polygon points="${hexagon(r)}" fill="${fill}" stroke="${fill}" stroke-width="${width}" stroke-linejoin="round"/>`;

export function rankInsigniaSvg({ rank }: { rank: string | null | undefined }): string | undefined {
  if (!isRankKey(rank)) return undefined;
  const p = rankPlate(rank);
  const id = `rank${++issued}`;
  const stops = (...c: [number, string, number?][]) =>
    c
      .map(
        ([o, color, a]) =>
          `<stop offset="${o}" stop-color="${color}"${a === undefined ? "" : ` stop-opacity="${a}"`}/>`,
      )
      .join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}"><defs>` +
    `<linearGradient id="${id}r" x1="0.2" y1="0" x2="0.8" y2="1">${stops([0, p.rimLight], [0.5, p.base], [1, p.rimDark])}</linearGradient>` +
    `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1">${stops([0, p.light], [0.55, p.base], [1, p.deep])}</linearGradient>` +
    `<radialGradient id="${id}h" cx="0.34" cy="0.2" r="0.62">${stops([0, "#FFFFFF", 0.55], [1, "#FFFFFF", 0])}</radialGradient>` +
    `<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1">${stops([0, "#FFFFFF"], [1, "#F3EEE4"])}</linearGradient>` +
    `</defs>` +
    shadow(6.4, 13, 0.035) +
    shadow(5.2, 11, 0.055) +
    shadow(4, 9, 0.08) +
    shadow(3, 8, 0.11) +
    plate(40, 8, `url(#${id}r)`) +
    plate(33.5, 7, `url(#${id}f)`) +
    plate(33.5, 7, `url(#${id}h)`) +
    rankGlyph(rank, p.rimDark, { dy: 2.4, opacity: 0.22 }) +
    rankGlyph(rank, p.rimDark, { dy: 1.4, opacity: 0.4 }) +
    rankGlyph(rank, `url(#${id}g)`) +
    "</svg>"
  );
}
