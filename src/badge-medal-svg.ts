import { n, WHITE } from "./art";
import { badgeArt } from "./badge-art";
import { badgeIcons, getBadgeIcon } from "./badge-icons";
import { semantic } from "./tokens/colors";

/**
 * The whole medal as one SVG string, so onli-app and onli-admin draw the identical thing from one
 * source instead of each rebuilding it from CSS (BRANDING.md §17). It is a string rather than a
 * styled box on purpose: a CSS-painted disc rendered with no fill at all whenever the compiled
 * stylesheet was behind the tokens. Nothing here touches CSS.
 *
 * A medal is a round disc, "the circle is the community", holding a pictogram. The disc is the
 * rarity and it climbs the brand's blue: Club White, then a pale blue, then Club Blue, and for
 * legendary the spectrum as a smooth gradient. What the badge is for is the pictogram
 * (`badge-art.ts`), which is the brand's own symbol wherever it has one.
 *
 * No `<defs>` and no `url(#…)` anywhere, a hard rule, not a preference. The medal is drawn inline
 * in the app (many svgs in one document), as a data-URI `<img>` in onli-admin, and natively on a
 * phone, and a gradient must be referenced by a document-wide id that duplicate inline svgs
 * resolve to whichever definition the document saw first. The spectrum is therefore drawn as a
 * stack of thin flat bands, each a circular segment painted over the one before, which at the
 * sizes a medal is shown at reads as one smooth gradient and needs neither a definition nor a clip.
 */

export type BadgeRarity = "common" | "uncommon" | "rare" | "legendary";

/** The medal's box and its disc, centred in it. */
const BOX = 48;
const C = BOX / 2;
const R = 22;

/**
 * The brand's spectrum, from the top left of the disc to the bottom right, as the guideline prints
 * it (p28, and the exhibition kit's bar): red, orange, yellow, pink, periwinkle, ending in Club Blue.
 */
const STOPS: readonly (readonly [number, string])[] = [
  [0, "#E7524C"],
  [0.2, "#F08A3C"],
  [0.4, "#F9D547"],
  [0.62, "#F5B2D6"],
  [0.82, "#948FF0"],
  [1, semantic.brand],
];

/** The bands the gradient is made of: at 64px a band is about a pixel wide. */
const BANDS = 48;

const channel = (hex: string, i: number) => Number.parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16);

/** The spectrum at `t` (0 to 1), blended between its two nearest stops. */
function spectrumAt(t: number): string {
  let i = 0;
  while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [t0, c0] = STOPS[i];
  const [t1, c1] = STOPS[i + 1];
  const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
  const mix = (j: number) => Math.round(channel(c0, j) + (channel(c1, j) - channel(c0, j)) * k);
  return `#${[0, 1, 2].map((j) => mix(j).toString(16).padStart(2, "0")).join("")}`;
}

/**
 * The gradient as `BANDS` bands across the disc along its diagonal. The first is the whole circle
 * and each after it the circular segment past a chord, painted over the one before, so the disc
 * stays a true circle. The arc runs the long way round for a chord short of the middle.
 */
function gradient(): string {
  const s = Math.SQRT1_2;
  let out = `<circle cx="${C}" cy="${C}" r="${R}" fill="${spectrumAt(0.5 / BANDS)}"/>`;
  for (let k = 1; k < BANDS; k++) {
    const t = -R + (2 * R * k) / BANDS;
    const h = Math.sqrt(R * R - t * t);
    const mx = C + t * s;
    const my = C + t * s;
    const a = `${n(mx - h * s)} ${n(my + h * s)}`;
    const b = `${n(mx + h * s)} ${n(my - h * s)}`;
    out += `<path d="M${a}A${R} ${R} 0 ${t < 0 ? 1 : 0} 0 ${b}Z" fill="${spectrumAt((k + 0.5) / BANDS)}"/>`;
  }
  return out;
}

const flat = (fill: string, edge?: string) =>
  `<circle cx="${C}" cy="${C}" r="${edge ? R - 0.75 : R}" fill="${fill}"${edge ? ` stroke="${edge}" stroke-width="1.5"` : ""}/>`;

const LOOKS: Record<BadgeRarity, { ink: string; disc: () => string }> = {
  common: { ink: semantic.ink, disc: () => flat(semantic.paper, semantic["line-strong"]) },
  uncommon: { ink: semantic.brand, disc: () => flat(semantic["brand-subtle"]) },
  rare: { ink: WHITE, disc: () => flat(semantic.brand) },
  legendary: { ink: semantic.ink, disc: gradient },
};

/** Not yet earned: an empty dashed place on the paper, with the pictogram in the quietest grey. */
const LOCKED_INK = "#B6B6BC";

/** The lucide glyph's own markup, lifted out of its 24-unit box and re-coloured. */
function glyphLayer(icon: string | null | undefined, color: string): string {
  const svg = getBadgeIcon(icon) ?? badgeIcons.award;
  const inner = svg.replace(/^<svg[^>]*>/, "").replace("</svg>", "");
  const size = 24;
  return (
    `<g transform="translate(${n(C - size / 2)} ${n(C - size / 2)})" fill="none" ` +
    `stroke="${color}" stroke-width="2.2" stroke-linecap="round" ` +
    `stroke-linejoin="round">${inner}</g>`
  );
}

/**
 * A badge.
 *
 * A badge in the seeded catalogue has its OWN DRAWING (`badge-art.ts`), keyed by `code`, as does
 * every per-course badge. A badge staff create later has none, and falls back to its lucide glyph in
 * the same disc, so it sits in a row of drawn ones without looking like a different kind of object.
 * Not yet earned is a dashed circle with the same drawing in grey.
 */
export function badgeMedalSvg({
  code,
  icon,
  rarity,
  earned = true,
}: {
  /** The badge's permanent code; what its artwork is keyed by. */
  code?: string | null;
  icon: string | null | undefined;
  rarity: BadgeRarity;
  earned?: boolean;
}): string {
  const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}">`;
  const look = LOOKS[rarity];
  const ink = earned ? look.ink : LOCKED_INK;
  // the drawings are authored in a 48-unit box, which is this one
  const subject = badgeArt(code, ink) ?? glyphLayer(icon, ink);
  if (!earned) {
    return (
      `${open}<circle cx="${C}" cy="${C}" r="${R - 0.75}" fill="${semantic.paper}" ` +
      `stroke="${semantic["line-strong"]}" stroke-width="1.5" stroke-dasharray="3.4 3.4"/>${subject}</svg>`
    );
  }
  return `${open}${look.disc()}${subject}</svg>`;
}
