import type { LucideIcon } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Pressable, type PressableProps, StyleSheet, View, type ViewStyle } from "react-native";
import Animated, { type CSSStyle, css } from "react-native-reanimated";
import { type SemanticColor, semantic } from "../tokens/colors";
import { motion } from "../tokens/motion";
import { useReducedMotion } from "./a11y";
import { cn } from "./cn";
import { EASE_OUT } from "./easing";
import { Icon } from "./icon";
import type { KeyframeStyle } from "./keyframes";
import { BRAND_FILL, DANGER_FILL, GHOST, HIT, HIT_MD, INK_FILL, PRESS, WASH } from "./recipes";
import { Spinner } from "./spinner";
import { Text, type TextTone } from "./text";

type Size = "sm" | "md" | "lg";

// gap is a number, not a class: the icon and label live inside an Animated.View, and
// NativeWind drops a className there.
// `slop` is the tap area above and below, to 44px; `hit` is its web half.
const SIZES: Record<
  Size,
  { box: string; side: string; gap: number; icon: number; slop: number; hit: string }
> = {
  sm: { box: "min-h-7", side: "px-3", gap: 6, icon: 15, slop: 8, hit: HIT },
  md: { box: "min-h-9", side: "px-4", gap: 6, icon: 16, slop: 4, hit: HIT_MD },
  lg: { box: "min-h-10", side: "px-5", gap: 8, icon: 18, slop: 2, hit: "" },
};

const VARIANTS = {
  primary: { box: BRAND_FILL, tone: "on-brand", iconTone: "on-brand" },
  /** The ghost pill: white on a 1px line that darkens to ink under the pointer. */
  secondary: { box: GHOST, tone: "default", iconTone: "ink" },
  /** The black pill, for the one thing to do next where blue already frames it. */
  ink: { box: INK_FILL, tone: "inverse", iconTone: "ink-inverse" },
  ghost: { box: WASH, tone: "brand", iconTone: "brand" },
  danger: { box: DANGER_FILL, tone: "danger", iconTone: "danger" },
  /**
   * On a blue (or black) surface: a white fill and an ink label, a soft white halo under the
   * pointer, and a white focus ring, since the brand ring does not show on the brand.
   */
  "on-brand": {
    box: "bg-surface hover:ring-[3px] hover:ring-on-brand/30 focus-visible:outline-on-brand",
    tone: "default",
    iconTone: "ink",
  },
} satisfies Record<string, { box: string; tone: TextTone; iconTone: SemanticColor }>;

type ButtonVariant = keyof typeof VARIANTS;

/**
 * The paper fill inside a `line` edge: without the edge a disabled button on the paper would lose
 * its shape. The edge is an inset ring, so it never changes the button's size.
 */
const DISABLED = {
  box: "bg-paper ring-1 ring-inset ring-line",
  tone: "muted",
  iconTone: "ink-muted",
} as const;
/** A ghost button has no shape to keep, so off it is its muted label alone. */
const DISABLED_GHOST = { ...DISABLED, box: "" } as const;

// A two-step dip needs two style commits as a transition, so the crossfade is one keyframe
// animation instead: down over `press`, back up over `fast`.
const DIP_MS = motion.duration.press + motion.duration.fast;
const DIP = css.keyframes<KeyframeStyle>({
  from: { opacity: 1, animationTimingFunction: EASE_OUT },
  [`${((motion.duration.press / DIP_MS) * 100).toFixed(4)}%`]: {
    opacity: 0.4,
    animationTimingFunction: EASE_OUT,
  },
  to: { opacity: 1 },
});

/** A label's words without its numbers: "Resend in 29s" and "Resend in 28s" are one label. */
const words = (title: string) => title.replace(/\d+/g, "");

export function Button({
  title,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "start",
  tool = false,
  loading,
  progress,
  disabled,
  className,
  ...props
}: Omit<PressableProps, "children"> & {
  title: string;
  variant?: ButtonVariant;
  size?: Size;
  icon?: LucideIcon;
  /** `end` for a glyph that points onward (an arrow). */
  iconPosition?: "start" | "end";
  /**
   * One of a row of ghost tools in a card: 10px sides. A row pulled out by as much (`-ml-2.5`)
   * has its first glyph under the words above it, and its wash still clear of the card's edge.
   */
  tool?: boolean;
  loading?: boolean;
  /** 0–1: the button becomes its own progress indicator, busy but not dimmed. */
  progress?: number;
  className?: string;
}) {
  const s = SIZES[size];
  const busy = progress !== undefined;
  // Disabled is the paper fill and a muted label, never a fade, and has no hover or press.
  const off = disabled && !loading && !busy;
  const v = off ? (variant === "ghost" ? DISABLED_GHOST : DISABLED) : VARIANTS[variant];
  const reduced = useReducedMotion();
  const shown = useRef(title);
  // Counts the dips rather than flagging one: it keys the animated view, and remounting is
  // what replays a CSS animation whose name has not changed.
  const [dip, setDip] = useState(0);
  // A label that changes under the finger (Join -> Leave) dips instead of snapping; never on
  // mount, and never when the reduce-motion setting itself flips.
  useEffect(() => {
    const same = words(shown.current) === words(title);
    shown.current = title;
    // A counting label is a stream, not a change of state, so it never dips.
    if (same || reduced || progress !== undefined) return;
    setDip((n) => n + 1);
  }, [title, reduced, progress]);
  const fade: CSSStyle<ViewStyle> =
    dip === 0 ? {} : { animationName: DIP, animationDuration: DIP_MS };
  // The fill is a style, not a class: NativeWind drops a className on an animated view. It grows
  // from its left edge by `transform`, which a busy page cannot stall.
  const fill: CSSStyle<ViewStyle> | null = busy
    ? {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        backgroundColor: semantic["brand-subtle"],
        transform: [{ scaleX: Math.min(1, Math.max(0, progress)) }],
        transformOrigin: "left",
        ...(reduced
          ? {}
          : {
              transitionProperty: "transform",
              transitionDuration: motion.duration.fast,
              transitionTimingFunction: EASE_OUT,
            }),
      }
    : null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ busy: loading || busy }}
      className={cn(
        "flex-row items-center justify-center rounded-full",
        !off && PRESS,
        s.box,
        tool ? "px-2.5" : s.side,
        s.hit,
        v.box,
        busy && "overflow-hidden",
        className,
      )}
      disabled={disabled || loading || busy}
      hitSlop={{ top: s.slop, bottom: s.slop }}
      {...props}
    >
      {fill ? <Animated.View aria-hidden style={fill} /> : null}
      {/* The label keeps its room while the spinner stands over it, so a busy button never
          changes size. */}
      <Animated.View
        key={dip}
        style={[
          {
            flexDirection: iconPosition === "end" ? "row-reverse" : "row",
            alignItems: "center",
            flexShrink: 1,
            gap: s.gap,
          },
          loading ? { opacity: 0 } : { opacity: 1, ...fade },
        ]}
      >
        {icon ? <Icon icon={icon} size={s.icon} tone={v.iconTone} strokeWidth={2} /> : null}
        <Text variant="label" tone={v.tone} className="font-body-bold">
          {title}
        </Text>
      </Animated.View>
      {loading ? (
        <View style={StyleSheet.absoluteFill} className="items-center justify-center">
          <Spinner size="small" tone={v.iconTone} />
        </View>
      ) : null}
    </Pressable>
  );
}
