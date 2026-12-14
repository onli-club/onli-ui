import type { ViewProps, ViewStyle } from "react-native";
import Animated, { type CSSStyle } from "react-native-reanimated";
import type { Spring } from "./easing";

export type SpringViewProps = Omit<ViewProps, "style"> & {
  /** Its `translateX`. */
  x: number;
  /** Its `scaleX`, about its centre. */
  sx?: number;
  spring: Spring;
  /** Whether a change of `x` or `sx` moves on `spring`; otherwise it is simply there. */
  moving: boolean;
  /**
   * Where a move begins, when not from where the view is: on the web only, a native transition
   * always carrying on from where it is.
   */
  from?: { x: number; sx?: number };
  style?: ViewStyle;
};

/**
 * A view placed by `transform` alone, which springs to a new place (docs/COMPONENTS.md →
 * SpringView). Native: reanimated's CSS transition, run off the JS thread; the web has its own
 * (`spring-view.web.tsx`).
 */
export function SpringView({
  x,
  sx = 1,
  spring,
  moving,
  from: _,
  style,
  ...rest
}: SpringViewProps) {
  const motion: CSSStyle<ViewStyle> = {
    transform: [{ translateX: x }, { scaleX: sx }],
    transitionProperty: "transform",
    transitionDuration: moving ? spring.duration : 0,
    transitionTimingFunction: spring.easing,
  };
  return <Animated.View {...rest} style={[style, motion]} />;
}
