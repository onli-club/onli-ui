import type { LucideIcon } from "lucide-react-native";
import { useEffect, useState } from "react";
import { type LayoutChangeEvent, Pressable, View } from "react-native";
import { pillKeeps } from "../spring";
import { semantic, shadows } from "../tokens";
import { useReducedMotion } from "./a11y";
import { cn } from "./cn";
import { SPRING, SPRING_OVER } from "./easing";
import { Icon } from "./icon";
import { isHovered, WASH } from "./recipes";
import { SpringPill } from "./spring-pill";
import { Text } from "./text";

/** `small` options: 13px labels with 12px sides. */
const SMALL = { option: "h-7 justify-center px-3", label: "font-body-bold text-[13px]" } as const;
/** An option's sides, which the thumb's end behind sinks at most half of into it as it lands. */
const SIDES = { small: 12, look: 16 } as const;

type Rect = { x: number; width: number; height: number };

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
  from: began,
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
  /**
   * Where the thumb stands as the switch is first drawn; it springs to `value` from there. For a
   * switch whose options are pages, drawn anew on each: the one the member came from.
   */
  from?: T;
  className?: string;
}) {
  const look = LOOKS[variant];
  const reduced = useReducedMotion();
  const [start, setStart] = useState(() =>
    began !== value && options.some((o) => o.value === began) ? began : undefined,
  );
  const at = start ?? value;
  const [rects, setRects] = useState<Record<string, Rect>>({});
  // Undefined until the option reports its box; until then that option draws its own thumb.
  const rect = rects[at];
  const ready = start !== undefined && !!rects[start] && !!rects[value];
  useEffect(() => {
    if (!ready) return;
    // once the thumb has been painted where it starts
    const frame = requestAnimationFrame(() => setStart(undefined));
    return () => cancelAnimationFrame(frame);
  }, [ready]);
  /**
   * The option the thumb is on and the one it left, once it is measured. Only a change of value
   * moves it, never the first placement or a resize, and it moves until the spring has settled.
   */
  const [track, setTrack] = useState<{ value: T; from: T | null } | null>(null);
  const [moving, setMoving] = useState(false);
  if (rect && track?.value !== at) {
    const glide = track !== null && !reduced;
    setTrack({ value: at, from: glide ? track.value : null });
    setMoving(glide);
  }
  useEffect(() => {
    // a new move, `track`, starts the wait again
    if (!moving || track === null) return;
    const t = setTimeout(() => setMoving(false), SPRING.settle.duration);
    return () => clearTimeout(t);
  }, [moving, track]);
  const from = moving && track?.from != null ? rects[track.from] : undefined;
  const side = small ? SIDES.small : SIDES.look;
  const keeps =
    rect && from
      ? pillKeeps(
          from,
          rect,
          Math.max(...Object.values(rects).map((r) => r.x + r.width)),
          SPRING_OVER,
          { left: side, right: side },
        )
      : undefined;

  const measure = (key: T) => (e: LayoutChangeEvent) => {
    const { x, width, height } = e.nativeEvent.layout;
    setRects((prev) => {
      const cur = prev[key];
      return cur && cur.x === x && cur.width === width && cur.height === height
        ? prev
        : { ...prev, [key]: { x, width, height } };
    });
  };

  return (
    <View className={cn("self-start", look.track, className)}>
      <View accessibilityRole="tablist" className="flex-row gap-1">
        {rect ? (
          <SpringPill
            left={rect.x}
            right={rect.x + rect.width}
            height={rect.height}
            color={look.thumb.backgroundColor}
            shadow={"boxShadow" in look.thumb ? look.thumb.boxShadow : undefined}
            moving={moving}
            keeps={keeps}
          />
        ) : null}
        {options.map((o) => {
          const active = o.value === at;
          return (
            <Pressable
              key={o.value}
              accessibilityRole="tab"
              accessibilityLabel={o.count ? `${o.label}, ${o.count}` : undefined}
              accessibilityState={{ selected: o.value === value }}
              hitSlop={6}
              onLayout={measure(o.value)}
              onPress={() => onChange(o.value)}
              style={active && !rect ? look.thumb : undefined}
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
