import { View } from "react-native";
import { cn } from "./cn";
import { Text, type TextSize, type TextTone } from "./text";

/**
 * Small count badge (unread counts). Caps display at 99+. Hidden from assistive tech: the
 * control it decorates carries the count in its own label ("Notifications, 3 unread").
 */
export function CountBadge({ count, className }: { count: number; className?: string }) {
  if (count <= 0) return null;
  return (
    <View
      aria-hidden
      className={cn(
        "min-h-[17px] min-w-[17px] items-center justify-center rounded-full bg-brand px-1",
        className,
      )}
    >
      <Text variant="label" tone="on-brand" size="2xs">
        {count > 99 ? "99+" : count}
      </Text>
    </View>
  );
}

const TAG_TONES = {
  brand: { box: "bg-brand", text: "on-brand" },
  ink: { box: "bg-ink", text: "inverse" },
  neutral: { box: "bg-surface-sunken", text: "secondary" },
} as const satisfies Record<string, { box: string; text: TextTone }>;

const TAG_SIZES = {
  md: { box: "px-2 py-0.5", text: "xs" },
  sm: { box: "px-1.5 py-px", text: "2xs" },
} as const satisfies Record<string, { box: string; text: TextSize }>;

/**
 * A round label in sentence case: roles (Mentor, Team) and statuses (Ready, Cancelled). One to
 * three words. `sm` sits beside a smaller name (a quoted post's byline).
 */
export function Tag({
  label,
  tone = "neutral",
  size = "md",
  className,
}: {
  label: string;
  tone?: keyof typeof TAG_TONES;
  size?: keyof typeof TAG_SIZES;
  className?: string;
}) {
  const { box, text } = TAG_TONES[tone];
  const dims = TAG_SIZES[size];
  return (
    <View className={cn("self-start rounded-full", dims.box, box, className)}>
      <Text variant="label" tone={text} size={dims.text}>
        {label}
      </Text>
    </View>
  );
}
