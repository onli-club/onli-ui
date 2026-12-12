import type { LucideIcon } from "lucide-react-native";
import { useEffect, useState } from "react";
import { type LayoutChangeEvent, Pressable, View, type ViewStyle } from "react-native";
import Animated, { type CSSStyle } from "react-native-reanimated";
import { motion, semantic, shadows } from "../tokens";
import { useReducedMotion } from "./a11y";
import { cn } from "./cn";
import { EASE_IN_OUT } from "./easing";
import { Icon } from "./icon";
import { isHovered, WASH } from "./recipes";
import { Text } from "./text";

// A style, not classes: NativeWind drops a className on an Animated.View.
const INDICATOR = {
  position: "absolute",
  left: 0,
  top: 0,
  bottom: 0,
  borderRadius: 9999,
  pointerEvents: "none",
} as const;

/** `small` options: 13px labels with 12px sides. */
const SMALL = { option: "h-7 justify-center px-3", label: "font-body-bold text-[13px]" } as const;

/**
 * `default` is a white thumb on a sunken track; `pill` (Top and New, and every switch since
 * BRANDING.md §16) a white track on a 1px line with a black thumb under the current option, 36px
 * tall, its labels Garet 480 at 14. A count is a quiet tag, never a blue one: blue and red counts
 * mean unread in this app.
 */
const LOOKS = {
  default: {
    track: "rounded-full bg-surface-sunken p-1",
    option: "px-4 py-1.5",
    thumb: { backgroundColor: semantic.surface, boxShadow: shadows.card },
    on: "default",
    off: "muted",
    label: undefined,
    glyph: { on: "ink", off: "ink-muted" },
    count: { on: "bg-surface-sunken", off: "bg-surface" },
    countText: { on: "secondary", off: "secondary" },
  },
  pill: {
    track: "rounded-full border border-line bg-surface p-[3px]",
    option: "h-7 justify-center px-4",
    thumb: { backgroundColor: semantic.ink },
    on: "inverse",
    off: "secondary",
    label: "font-body-bold text-base",
    glyph: { on: "ink-inverse", off: "ink-secondary" },
    count: { on: "bg-ink-inverse/20", off: "bg-surface-sunken" },
    countText: { on: "inverse", off: "secondary" },
  },
} as const;

/**
 * The padding sits on an outer view and the options on an inner one with none, because Yoga
 * positions an absolute child from its parent's BORDER edge while the web positions it from
 * the padding edge — with no padding in between, the indicator and the measured option x
 * share one origin on both.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  variant = "default",
  small = false,
  className,
}: {
  /**
   * `count` sits in a tag after the label (Notes 3), never joined to it by a character; `icon`
   * leads the label.
   */
  options: ReadonlyArray<{ value: T; label: string; count?: number; icon?: LucideIcon }>;
  value: T;
  onChange: (value: T) => void;
  variant?: keyof typeof LOOKS;
  /** A pill's options at 13px with 12px sides, for a toggle in a narrow card. */
  small?: boolean;
  className?: string;
}) {
  const look = LOOKS[variant];
  const reduced = useReducedMotion();
  const [rects, setRects] = useState<Record<string, { x: number; width: number }>>({});
  // Undefined until the option reports its box; until then that option draws its own thumb.
  const rect = rects[value];
  const measured = rect !== undefined;
  /**
   * The option the thumb last came to rest on: it differs from `value` while the thumb glides, and
   * only a change of value glides, never the first placement or a resize.
   */
  const [settled, setSettled] = useState<T | null>(null);
  const glide = measured && !reduced && settled !== null && settled !== value;
  useEffect(() => {
    if (!measured || settled === value) return;
    if (!glide) {
      setSettled(value);
      return;
    }
    const t = setTimeout(() => setSettled(value), motion.duration.base);
    return () => clearTimeout(t);
  }, [measured, settled, value, glide]);

  const style: CSSStyle<ViewStyle> = {
    opacity: rect ? 1 : 0,
    width: rect?.width ?? 0,
    transform: [{ translateX: rect?.x ?? 0 }],
    transitionProperty: ["transform", "width"],
    transitionDuration: glide ? motion.duration.base : 0,
    transitionTimingFunction: EASE_IN_OUT,
  };

  const measure = (key: T) => (e: LayoutChangeEvent) => {
    const { x: nx, width: nw } = e.nativeEvent.layout;
    setRects((prev) => {
      const cur = prev[key];
      return cur && cur.x === nx && cur.width === nw
        ? prev
        : { ...prev, [key]: { x: nx, width: nw } };
    });
  };

  return (
    <View className={cn("self-start", look.track, className)}>
      <View accessibilityRole="tablist" className="flex-row gap-1">
        <Animated.View aria-hidden style={[INDICATOR, look.thumb, style]} />
        {options.map((o) => {
          const active = o.value === value;
          return (
            <Pressable
              key={o.value}
              accessibilityRole="tab"
              accessibilityLabel={o.count ? `${o.label}, ${o.count}` : undefined}
              accessibilityState={{ selected: active }}
              hitSlop={6}
              onLayout={measure(o.value)}
              onPress={() => onChange(o.value)}
              style={active && !measured ? look.thumb : undefined}
              // the wash would paint over the indicator, so only an unselected option wears it
              className={cn(
                "rounded-full transition-colors duration-fast focus-visible:-outline-offset-2",
                small ? SMALL.option : look.option,
                !active && WASH,
              )}
            >
              {(state) => {
                // an idle option under the pointer or the finger: brand text on the wash
                const lit = !active && (isHovered(state) || state.pressed);
                return (
                  <View className="flex-row items-center gap-1.5">
                    {o.icon ? (
                      <Icon
                        icon={o.icon}
                        size={16}
                        tone={active ? look.glyph.on : lit ? "brand" : look.glyph.off}
                      />
                    ) : null}
                    <Text
                      variant="label"
                      tone={active ? look.on : lit ? "brand-strong" : look.off}
                      className={cn(
                        "transition-colors duration-fast",
                        small ? SMALL.label : look.label,
                      )}
                    >
                      {o.label}
                    </Text>
                    {o.count ? (
                      <View
                        className={cn(
                          "rounded-full px-2 py-0.5",
                          active ? look.count.on : look.count.off,
                        )}
                      >
                        <Text
                          variant="label"
                          size="xs"
                          tone={active ? look.countText.on : look.countText.off}
                        >
                          {String(o.count)}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                );
              }}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
