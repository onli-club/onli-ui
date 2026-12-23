import type { LucideIcon } from "lucide-react-native";
import { Pressable, type PressableProps } from "react-native";
import type { SemanticColor } from "../tokens/colors";
import { cn } from "./cn";
import { Icon } from "./icon";
import { BRAND_FILL, HIT_ROUND, isHovered, PAPER, WASH } from "./recipes";

/**
 * Where the button sits decides its hover (docs/COMPONENTS.md → Hover and press). `default` is
 * inside a white card or a menu: the blue wash, the glyph turning `brand`. `paper` sits straight
 * on the paper: a white disc with an edge, the glyph turning `ink`. `outline` is the white round
 * button with an edge (a bar's back button), whose edge turns ink.
 */
const VARIANTS = {
  default: { box: WASH, iconTone: "ink-secondary", hoverTone: "brand" },
  paper: { box: PAPER, iconTone: "ink-secondary", hoverTone: "ink" },
  outline: {
    box: "border border-line bg-surface hover:border-ink active:border-ink",
    iconTone: "ink",
    hoverTone: "ink",
  },
  /** Filled call-to-action (e.g. a send button). */
  primary: { box: BRAND_FILL, iconTone: "on-brand", hoverTone: "on-brand" },
} satisfies Record<string, { box: string; iconTone: SemanticColor; hoverTone: SemanticColor }>;

/** The press area: 32px, or 40px for a bar's main control. */
const BOXES = { sm: "h-8 w-8", lg: "h-10 w-10" } as const;

export function IconButton({
  icon,
  size = 20,
  box = "sm",
  variant = "default",
  className,
  disabled,
  ...props
}: Omit<PressableProps, "children" | "accessibilityLabel"> & {
  icon: LucideIcon;
  /** Required: the glyph is the only visible content, so this is the button's whole name. */
  accessibilityLabel: string;
  size?: number;
  box?: keyof typeof BOXES;
  variant?: keyof typeof VARIANTS;
  className?: string;
}) {
  const v = VARIANTS[variant];
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={6}
      disabled={disabled}
      className={cn(
        "items-center justify-center rounded-full",
        BOXES[box],
        HIT_ROUND,
        // Disabled is never a fade and has no hover or press: a filled button turns paper, and
        // a glyph alone turns faint.
        disabled
          ? variant === "primary" && "bg-paper"
          : cn("transition duration-press ease-out active:scale-[0.94]", v.box),
        className,
      )}
      {...props}
    >
      {(state) => (
        <Icon
          icon={icon}
          size={size}
          tone={
            disabled
              ? variant === "primary"
                ? "ink-muted"
                : "ink-faint"
              : isHovered(state) || state.pressed
                ? v.hoverTone
                : v.iconTone
          }
        />
      )}
    </Pressable>
  );
}
