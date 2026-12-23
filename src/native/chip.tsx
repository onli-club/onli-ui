import { Check } from "lucide-react-native";
import { Pressable, View } from "react-native";
import { cn } from "./cn";
import { Icon } from "./icon";
import { GHOST_HOVER, GHOST_REST, HIT } from "./recipes";
import { Text } from "./text";

const LOOKS = {
  light: { idle: GHOST_REST, hover: GHOST_HOVER, text: "default" },
  inverse: {
    idle: "border-ink-inverse/40",
    hover: "hover:bg-ink-inverse/[.12] active:bg-ink-inverse/20",
    text: "inverse",
  },
} as const;

/**
 * A topic, a skill or a filter, as a pill. Selected, it is black with a white label; `inverse` is
 * the unselected look for a black surface, a white outline and a white label.
 */
export function Chip({
  label,
  selected = false,
  inverse = false,
  onPress,
  className,
}: {
  label: string;
  selected?: boolean;
  inverse?: boolean;
  onPress?: () => void;
  className?: string;
}) {
  const look = LOOKS[inverse ? "inverse" : "light"];
  const classes = cn(
    // Both states carry the 1px border, so selecting a chip never shifts its neighbours.
    "min-h-8 flex-row items-center gap-1 self-start rounded-full border px-3.5 transition-colors duration-fast",
    selected
      ? cn("border-ink bg-ink", onPress && "active:border-ink-press active:bg-ink-press")
      : look.idle,
    onPress && !selected && look.hover,
    className,
  );
  // Selection is shown by a glyph as well as the fill, so colour is never the only cue.
  const text = (
    <>
      {selected && onPress ? (
        <Icon icon={Check} size={12} tone="ink-inverse" strokeWidth={2.4} />
      ) : null}
      <Text variant="label" tone={selected ? "inverse" : look.text}>
        {label}
      </Text>
    </>
  );
  if (!onPress) return <View className={classes}>{text}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={8}
      onPress={onPress}
      className={cn(classes, HIT)}
    >
      {text}
    </Pressable>
  );
}
