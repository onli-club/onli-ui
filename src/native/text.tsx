import type { Ref } from "react";
import { Text as RNText, type TextProps } from "react-native";
import { cn } from "./cn";

const VARIANTS = {
  /** Hero headlines. */
  display: { font: "font-display", size: "text-5xl", track: "tracking-[-0.96px]" },
  /** Page and section titles. */
  title: { font: "font-display", size: "text-2xl" },
  /** Card headings. */
  heading: { font: "font-body-bold", size: "text-lg" },
  /** Names (a member's, a course's) and emphasized UI text. */
  subheading: { font: "font-body-bold", size: "text-base" },
  body: { font: "font-body", size: "text-base" },
  "body-sm": { font: "font-body", size: "text-sm" },
  /** Buttons, form labels, tabs. */
  label: { font: "font-body-md", size: "text-sm" },
  caption: { font: "font-body", size: "text-xs" },
} as const;

const TONES = {
  default: "text-ink",
  secondary: "text-ink-secondary",
  muted: "text-ink-muted",
  inverse: "text-ink-inverse",
  "inverse-muted": "text-ink-inverse-muted",
  brand: "text-brand",
  "brand-strong": "text-brand-strong",
  "on-brand": "text-on-brand",
  danger: "text-danger",
} as const;

type TextVariant = keyof typeof VARIANTS;
export type TextTone = keyof typeof TONES;
// Literal class map (not `text-${size}`) so Tailwind's scanner sees every class.
const SIZES = {
  "2xs": "text-2xs",
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
} as const;

export type TextSize = keyof typeof SIZES;

const DEFAULT_TONE: Partial<Record<TextVariant, TextTone>> = { caption: "muted" };

// Tailwind resolves conflicting utilities by stylesheet order, not className order,
// so a variant class is dropped whenever the caller's className overrides its group.
const SIZE_OVERRIDE = /(^|\s)text-(2xs|xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|\[)/;
const FONT_OVERRIDE = /(^|\s)font-/;
const COLOR_OVERRIDE = /(^|\s)text-(ink|brand|on-brand|danger|like|success|rarity-|rank-|heat-)/;
const TRACK_OVERRIDE = /(^|\s)tracking-/;

/**
 * Non-selectable by default: nearly all Text is UI chrome and must not highlight on
 * click. Pass `selectable` on user content (post bodies, comments, bios) so people
 * can copy it.
 */
export function Text({
  variant = "body",
  tone,
  size,
  className,
  selectable = false,
  maxFontSizeMultiplier,
  ...props
}: Omit<TextProps, "selectable"> & {
  /** The native text, for a caller that measures it. */
  ref?: Ref<RNText>;
  variant?: TextVariant;
  tone?: TextTone;
  /** Type-scale step that replaces the variant's size (e.g. size="sm" for a dense row). */
  size?: TextSize;
  className?: string;
  selectable?: boolean;
}) {
  const v = VARIANTS[variant];
  const cls = className ?? "";
  return (
    <RNText
      // Chrome scales to 1.3× with the OS font size so fixed-height controls never clip;
      // user content (selectable) wraps freely, so it may grow to 2×.
      maxFontSizeMultiplier={maxFontSizeMultiplier ?? (selectable ? 2 : 1.3)}
      className={cn(
        selectable ? "select-text" : "select-none",
        !FONT_OVERRIDE.test(cls) && v.font,
        !SIZE_OVERRIDE.test(cls) && (size ? SIZES[size] : v.size),
        !COLOR_OVERRIDE.test(cls) && TONES[tone ?? DEFAULT_TONE[variant] ?? "default"],
        "track" in v && !TRACK_OVERRIDE.test(cls) && v.track,
        cls,
      )}
      {...props}
    />
  );
}
