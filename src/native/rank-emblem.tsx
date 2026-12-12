import { useMemo } from "react";
import { rankInsigniaSvg } from "../rank-insignia-svg";
import { SvgImage } from "./svg-image";

/**
 * A rank's emblem (BRANDING.md §17): the hexagon in the rung's spectrum colour with its brand
 * pictogram. `rank` is the rung's permanent key, never its name; a key nobody drew renders nothing.
 * Hidden from assistive tech unless `accessibilityLabel` is given: the rank's name is almost always
 * text beside it.
 *
 * The emblem carries gradients, so its markup holds ids unique to each call; it is built once per
 * instance here and never shared between instances, so two on one screen never collide.
 */
export function RankEmblem({
  rank,
  size = 28,
  accessibilityLabel,
}: {
  rank: string | null | undefined;
  size?: number;
  accessibilityLabel?: string;
}) {
  const xml = useMemo(() => rankInsigniaSvg({ rank }), [rank]);
  if (!xml) return null;
  return <SvgImage xml={xml} size={size} accessibilityLabel={accessibilityLabel} />;
}
