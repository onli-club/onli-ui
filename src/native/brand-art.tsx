import { useMemo } from "react";
import { View } from "react-native";
import { SvgXml } from "react-native-svg";
import { GRID_ASPECT, gridSvg } from "../brand-art";
import { type SemanticColor, semantic } from "../tokens/colors";

/**
 * The brand's curved grid from `@onli/ui/brand-art`, as wide as `className` (or its parent) makes
 * it, with its height from the artwork. Decorative: hidden from assistive tech and from the
 * pointer.
 */
export function BrandArt({ tone, className }: { tone: SemanticColor; className?: string }) {
  const xml = useMemo(() => gridSvg(semantic[tone]), [tone]);
  return (
    <View
      aria-hidden
      className={className}
      style={{ aspectRatio: GRID_ASPECT, pointerEvents: "none" }}
    >
      <SvgXml xml={xml} width="100%" height="100%" />
    </View>
  );
}
