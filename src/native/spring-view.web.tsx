import { useLayoutEffect, useRef } from "react";
import { View, type ViewStyle } from "react-native";
import { springAt } from "../spring";
import type { SpringViewProps } from "./spring-view";

type Place = [x: number, sx: number];
// the little of the Web Animations API used here (the kit compiles without the DOM's types)
type Running = { currentTime: unknown; cancel(): void; onfinish: (() => void) | null };
type Animatable = {
  animate?: (
    frames: { transform: string }[],
    options: { duration: number; easing: string },
  ) => Running;
};
type Run = { anim: Running; from: Place; to: Place; points: number[]; duration: number };

const mix = (from: Place, to: Place, k: number): Place => [
  from[0] + (to[0] - from[0]) * k,
  from[1] + (to[1] - from[1]) * k,
];
const transformOf = ([x, sx]: Place) => `translateX(${x}px) scaleX(${sx})`;

/** Where a running move has the view now, from its own clock. */
function placeOf(run: Run): Place {
  const elapsed = Number(run.anim.currentTime ?? 0);
  return mix(run.from, run.to, springAt(run.points, elapsed / run.duration));
}

/**
 * The web's `SpringView`: the spring plays as a Web Animation of `transform` through its sampled
 * points, each stretch linear, which Chrome and Safari both run off the main thread, so a page busy
 * opening cannot stall it (a `linear()` timing function would do in Chrome, but Safari runs that
 * on the main thread, WebKit bug 312407). The view's own style holds where it ends; a move taken
 * over by another starts from where the first has it, read from its clock.
 */
export function SpringView({ x, sx = 1, spring, moving, from, style, ...rest }: SpringViewProps) {
  const ref = useRef<View>(null);
  const run = useRef<Run | null>(null);
  const last = useRef<Place | null>(null);
  const fromX = from?.x;
  const fromSx = from?.sx ?? 1;

  // runs again when `from` changes too, but moves nothing unless the view's place has changed
  useLayoutEffect(() => {
    const was = last.current;
    last.current = [x, sx];
    if (!was || (was[0] === x && was[1] === sx)) return;
    const start: Place =
      fromX !== undefined ? [fromX, fromSx] : run.current ? placeOf(run.current) : was;
    run.current?.anim.cancel();
    run.current = null;
    const node = ref.current as unknown as Animatable | null;
    if (!moving || typeof node?.animate !== "function") return;
    const to: Place = [x, sx];
    const anim = node.animate(
      spring.points.map((p) => ({ transform: transformOf(mix(start, to, p)) })),
      { duration: spring.duration, easing: "linear" },
    );
    const mine: Run = { anim, from: start, to, points: spring.points, duration: spring.duration };
    run.current = mine;
    anim.onfinish = () => {
      if (run.current === mine) run.current = null;
    };
  }, [x, sx, moving, spring, fromX, fromSx]);

  return (
    <View
      ref={ref}
      {...rest}
      style={[
        style,
        { transform: [{ translateX: x }, { scaleX: sx }], willChange: "transform" } as ViewStyle,
      ]}
    />
  );
}
