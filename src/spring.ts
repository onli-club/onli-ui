/**
 * The one spring's geometry, framework-free (docs/COMPONENTS.md → SpringView): its curve, and where
 * the pieces of a pill drawn by `transform` go. Covered by `bun run test`.
 */

/**
 * A spring as a duration and the points of a CSS `linear()` curve, so a transition the browser
 * runs can overshoot and settle (`tokens.motion.spring`). `bounce` is how far it overshoots, above
 * 0 and below 1, and `response` the seconds of one swing. To `"rest"` the curve runs until the
 * spring is within `rest` of where it stops, then lands there; to `"arrival"` it ends where the
 * spring first gets there, the same start with no overshoot, for what has to keep in step with it
 * but must not pass its mark.
 */
export function springCurve(
  bounce: number,
  response: number,
  to: "rest" | "arrival" = "rest",
  samples = 96,
  rest = 0.002,
) {
  const damping = 1 - bounce;
  const natural = (2 * Math.PI) / response;
  const decay = damping * natural;
  const swing = natural * Math.sqrt(1 - damping * damping);
  const seconds =
    to === "rest"
      ? Math.log(1 / (Math.sqrt(1 - damping * damping) * rest)) / decay
      : (Math.PI - Math.atan(swing / decay)) / swing;
  const at = (t: number) =>
    1 - Math.exp(-decay * t) * (Math.cos(swing * t) + (decay / swing) * Math.sin(swing * t));
  const points = Array.from({ length: samples + 1 }, (_, i) =>
    i === samples ? 1 : Math.round(at((seconds * i) / samples) * 10_000) / 10_000,
  );
  return { duration: Math.round(seconds * 1000), points };
}

/**
 * `points` with only `keep` (0 to 1) of its overshoot, from where it first reaches 1: what runs
 * past its mark by too much for where it lands keeps the same start and settles softer.
 */
export function capOvershoot(points: number[], keep: number) {
  const first = points.findIndex((p) => p >= 1);
  return first < 0 ? points : points.map((p, i) => (i < first ? p : 1 + (p - 1) * keep));
}

/** Where `points`, spread evenly over a move, put it `share` (0 to 1) of the way through. */
export function springAt(points: number[], share: number) {
  const at = Math.min(Math.max(share, 0), 1) * (points.length - 1);
  const i = Math.min(Math.floor(at), points.length - 2);
  return points[i] + (points[i + 1] - points[i]) * (at - i);
}

/** Where a pill or a view sits along a row: its left edge and its width. */
export type Span = { x: number; width: number };

/**
 * The `translateX` and `scaleX` that draw a view `base` wide, scaled about its centre, from `left`
 * across `width`: both change by the same share of a move, so its edges do too.
 */
export const stretchTo = (left: number, width: number, base: number) => ({
  x: left + (width - base) / 2,
  sx: width / base,
});

/**
 * A pill drawn by `transform` is two round ends and two pieces between them, each piece reaching
 * from one end's centre toward the other's (`SpringPill`). This is how far, the pill `width` wide
 * and `height` tall where it ends: three quarters of the room between the centres, so on the way
 * the pieces still meet and neither passes the other end's centre.
 */
export const pillReach = (width: number, height: number) => 0.75 * Math.max(0, width - height);

/**
 * How much of the spring's overshoot (`over`, how far past 1 it runs) each end of a pill keeps as
 * it moves from `from` to `to` in a row `end` wide that stays as wide (a switch's thumb, the dock
 * from `md`). The end in front keeps what the row leaves it past its mark, however far it has come,
 * so it never leaves the row: none at the row's last place. The end behind overshoots into its new
 * place, by at most half the place's `pad` that side, clear of what the place holds.
 */
export function pillKeeps(
  from: Span,
  to: Span,
  end: number,
  over: number,
  pad: { left: number; right: number },
) {
  const right = to.x > from.x;
  const room = Math.max(0, right ? end - to.x - to.width : to.x);
  const reach = right ? to.x + to.width : end - to.x;
  const back = Math.abs(right ? to.x - from.x : to.x + to.width - from.x - from.width);
  const front = Math.min(1, room / (over * reach));
  const behind = back === 0 ? 1 : Math.min(1, pad[right ? "left" : "right"] / 2 / (over * back));
  return right ? { left: behind, right: front } : { left: front, right: behind };
}
