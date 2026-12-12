import type { ReactNode } from "react";
import { Pressable, type PressableProps, View } from "react-native";
import { cn } from "./cn";
import { LIFT } from "./recipes";

// No border (onli-ui/docs/BRANDING.md §11.1): white on the paper is the card. overflow-hidden
// clips a child that reaches past the card (a cover image, an absolute layer) to its corners.
const BASE = "overflow-hidden rounded-xl bg-surface";

export function Card({
  children,
  padded = true,
  className,
  onPress,
  ...props
}: Omit<PressableProps, "children"> & {
  children: ReactNode;
  padded?: boolean;
  className?: string;
}) {
  const classes = cn(BASE, padded && "p-5", className);
  if (!onPress) return <View className={classes}>{children}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      // a tile that is one link lifts; 0.995 pressed, since a wide card at 0.97 shifts its edge
      // by tens of pixels
      className={cn(classes, LIFT)}
      {...props}
    >
      {children}
    </Pressable>
  );
}
