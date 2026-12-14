import { cubicBezier, linear } from "react-native-reanimated";
import { capOvershoot, springCurve } from "../spring";
import { motion } from "../tokens/motion";

/** The token curves as reanimated CSS timing functions. */
export const EASE_OUT = cubicBezier(...motion.curve.out);
export const EASE_IN_OUT = cubicBezier(...motion.curve.inOut);

const { bounce, response } = motion.spring;
const SETTLE = springCurve(bounce, response);
const ARRIVE = springCurve(bounce, response, "arrival");

/**
 * The spring (`tokens.motion.spring`) as what moves on it takes it: its duration, its sampled
 * `points` (played as keyframes by `SpringView` on the web) and the same as a reanimated timing
 * function. `settle`, the whole of it: there in 190ms, 7% past, settled by 640ms. `arrive`, the
 * same spring cut where it first gets there, for what keeps pace with something on `settle` but
 * must not pass its mark.
 */
export const SPRING = {
  settle: { duration: SETTLE.duration, points: SETTLE.points, easing: linear(...SETTLE.points) },
  arrive: { duration: ARRIVE.duration, points: ARRIVE.points, easing: linear(...ARRIVE.points) },
};

export type Spring = (typeof SPRING)["settle"];

/** How far past where it stops the spring runs, as a share of the move. */
export const SPRING_OVER = Math.max(...SETTLE.points) - 1;

/** The spring keeping `keep` (0 to 1) of its overshoot: each end of a pill (`pillKeeps`). */
export function springKept(keep: number): Spring {
  if (keep >= 1) return SPRING.settle;
  const points = capOvershoot(SETTLE.points, keep);
  return { duration: SETTLE.duration, points, easing: linear(...points) };
}
