import { n } from "./art";
import { PICTOGRAMS, type PictogramName, pictogram } from "./brand-pictograms";
import { semantic } from "./tokens/colors";

/**
 * One emblem per rung of the standing ladder, keyed by the rung's permanent `key` (BRANDING.md §17):
 * a rounded hexagon in the rung's colour on the spectrum (`rank-1` … `rank-6`, the same one the climb
 * chart and the rank ring use, so an emblem and the ring around a photo agree) with the brand's own
 * pictogram embossed on it. A rung is a different object, never the same one fuller, and none counts
 * anything: the spark that starts it all, the arrow of the climb, the clover, the star, the globe, the
 * gem. The frame is a hexagon because a badge is a disc and the two must not be mistaken for each other.
 *
 * Drawn in a 100-unit box, the hexagon centred on (50, 50).
 */

export const SIZE = 100;
export const CENTRE = SIZE / 2;

/** The pictogram's longer side, and the weight it is fattened by, in the 100-unit box. */
const GLYPH = 38;
const BOLD = 3.2;

type Plate = {
  /** The face's top, its middle (the rung's own colour) and its bottom. */
  light: string;
  base: string;
  deep: string;
  /** The rim's lit and shaded ends: the plate's bevel runs from one to the other. */
  rimLight: string;
  rimDark: string;
};

/** The six plates: the rung's spectrum colour as the middle, tinted lighter above and deeper below. */
const PLATES = {
  beginner: {
    light: "#FBE36B",
    base: semantic["rank-1"],
    deep: "#D9A100",
    rimLight: "#FFF3B0",
    rimDark: "#B98600",
  },
  enthusiast: {
    light: "#F9B070",
    base: semantic["rank-2"],
    deep: "#CC6414",
    rimLight: "#FFD7B0",
    rimDark: "#A94E0B",
  },
  practitioner: {
    light: "#F28BA6",
    base: semantic["rank-3"],
    deep: "#BE2F57",
    rimLight: "#FFC2D1",
    rimDark: "#912240",
  },
  specialist: {
    light: "#B9AEF7",
    base: semantic["rank-4"],
    deep: "#6F5CD0",
    rimLight: "#DCD6FF",
    rimDark: "#4E3DA8",
  },
  mentor: {
    light: "#86AEF7",
    base: semantic["rank-5"],
    deep: "#2B5FC9",
    rimLight: "#C2D7FF",
    rimDark: "#1D44A0",
  },
  master: {
    light: "#3F86F6",
    base: semantic["rank-6"],
    deep: "#003FB0",
    rimLight: "#8FBAFF",
    rimDark: "#002C86",
  },
} satisfies Record<string, Plate>;

export type RankKey = keyof typeof PLATES;

const PICTO: Record<RankKey, PictogramName> = {
  beginner: "spark",
  enthusiast: "arrow",
  practitioner: "clover",
  specialist: "star",
  mentor: "globe",
  master: "gem",
};

/** Own keys only: 'constructor' and the other prototype names are not rungs. */
export function isRankKey(v: string | null | undefined): v is RankKey {
  return !!v && Object.hasOwn(PLATES, v);
}

export function rankPlate(key: RankKey): Plate {
  return PLATES[key];
}

/** A rounded hexagon's corners, point up, as an SVG `points` list. */
export function hexagon(radius: number): string {
  return Array.from({ length: 6 }, (_, k) => {
    const a = ((-90 + 60 * k) * Math.PI) / 180;
    return `${n(CENTRE + radius * Math.cos(a))},${n(CENTRE + radius * Math.sin(a))}`;
  }).join(" ");
}

/**
 * Where each pictogram sits on its plate, measured: rendered, its bounding box and centre of mass
 * found, and the point halfway between them (what the eye centres on) moved to the plate's centre,
 * with a scale that gives each a similar visual weight. See the same table in badge-art.ts; redo it
 * when a pictogram or its size changes.
 */
const FIT: Record<RankKey, readonly [scale: number, dx: number, dy: number]> = {
  beginner: [1.15, 1.7, -0.1],
  enthusiast: [1.0, -2.0, 2.4],
  practitioner: [0.9, -0.1, -0.1],
  specialist: [1.01, 0.5, 0.5],
  mentor: [0.9, 0.1, 0.1],
  master: [1.0, 0.7, 2.1],
};

/** The rung's pictogram, painted in `fill`, centred on the plate. */
export function rankGlyph(
  key: RankKey,
  fill: string,
  { dy = 0, opacity = 1 }: { dy?: number; opacity?: number } = {},
): string {
  const name = PICTO[key];
  const [scale, ox, oy] = FIT[key];
  const size = GLYPH * scale;
  const bold = (BOLD * Math.max(PICTOGRAMS[name].box[2], PICTOGRAMS[name].box[3])) / size;
  return pictogram(name, size, fill, { cx: CENTRE + ox, cy: CENTRE + oy + dy, bold, opacity });
}
