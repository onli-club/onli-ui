import type { LucideIcon } from "lucide-react-native";
import { View } from "react-native";
import type { SemanticColor } from "../tokens/colors";
import { cn } from "./cn";
import { Icon } from "./icon";

const TONES = {
  neutral: { box: "bg-surface-sunken", icon: "ink-secondary" },
  /** `neutral` inside a row under the pointer: the disc turns white, the glyph `brand`. */
  hover: { box: "bg-surface", icon: "brand" },
  brand: { box: "bg-brand-subtle", icon: "brand" },
  solid: { box: "bg-brand", icon: "on-brand" },
  danger: { box: "bg-danger-subtle", icon: "danger" },
  /** Scrim tile for glyphs over media (e.g. a play button). */
  overlay: { box: "bg-overlay", icon: "ink-inverse" },
} satisfies Record<string, { box: string; icon: SemanticColor }>;

/**
 * A round holder for a glyph. `size` is the tile's side in px; the icon defaults to ~45% of
 * it.
 */
export function IconTile({
  icon,
  size = 40,
  iconSize,
  tone = "neutral",
  strokeWidth,
  fill,
  className,
}: {
  icon: LucideIcon;
  size?: number;
  iconSize?: number;
  tone?: keyof typeof TONES;
  strokeWidth?: number;
  fill?: SemanticColor;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <View
      className={cn("items-center justify-center rounded-full", t.box, className)}
      style={{ width: size, height: size }}
    >
      <Icon
        icon={icon}
        size={iconSize ?? Math.round(size * 0.45)}
        tone={t.icon}
        strokeWidth={strokeWidth}
        fill={fill}
      />
    </View>
  );
}
