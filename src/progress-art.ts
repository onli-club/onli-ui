import { type RankStep, spectrum } from "./tokens/colors";

/**
 * The progress drawings' geometry, framework-free so `bun test` covers it: the spectrum sampled
 * at a point, the `Ring`'s arcs and the `ClimbChart`. The components draw what these return.
 */

const n = (v: number) => Number(v.toFixed(2));

const channels = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));

/** The spectrum's colour `t` of the way along it (0 yellow to 1 Club Blue), as `#RRGGBB`. */
export function spectrumAt(t: number) {
  const at = Math.min(1, Math.max(0, t)) * 100;
  const i = Math.max(0, spectrum.findIndex((s) => s.at >= at) - 1);
  const a = spectrum[i];
  const b = spectrum[Math.min(i + 1, spectrum.length - 1)];
  const k = b.at === a.at ? 0 : (at - a.at) / (b.at - a.at);
  const [ca, cb] = [channels(a.color), channels(b.color)];
  return `#${ca
    .map((c, j) =>
      Math.round(c + (cb[j] - c) * k)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")
    .toUpperCase()}`;
}

/** Arcs per full turn: enough that the colour change between two reads as one sweep. */
const RING_ARCS = 48;

/**
 * A progress ring `size` px across, its stroke `stroke` px wide, filled clockwise from the top to
 * `value` (0 to 1): the track's radius and centre, and the filled part as short arcs, each
 * stroked in the spectrum at its share of the whole turn, so the colour runs along the arc as
 * the member's progress does. `ends` are the two round caps' centres and colours; a full ring
 * has none.
 */
export function ringArcs(size: number, stroke: number, value: number) {
  const r = (size - stroke) / 2;
  const c = size / 2;
  const v = Math.min(1, Math.max(0, value));
  const point = (f: number) => {
    const a = -Math.PI / 2 + 2 * Math.PI * f;
    return { x: n(c + r * Math.cos(a)), y: n(c + r * Math.sin(a)) };
  };
  const count = v <= 0 ? 0 : Math.max(2, Math.ceil(RING_ARCS * v));
  const arcs = Array.from({ length: count }, (_, k) => {
    const f0 = (v * k) / count;
    const f1 = (v * (k + 1)) / count;
    const p0 = point(f0);
    const p1 = point(f1);
    return {
      d: `M${p0.x} ${p0.y}A${n(r)} ${n(r)} 0 0 1 ${p1.x} ${p1.y}`,
      color: spectrumAt((f0 + f1) / 2),
    };
  });
  const ends =
    v > 0 && v < 1
      ? [
          { ...point(0), color: spectrumAt(0) },
          { ...point(v), color: spectrumAt(v) },
        ]
      : [];
  return { r: n(r), c, arcs, ends };
}

/**
 * The chart's metrics. `top` is the room over Master's guide line and `bottom` the room under
 * Beginner's. A rung's marker is its emblem, `emblem` px across and centred `markerGap` left
 * of its name; the guide line stops `lineGap` short of the marker's centre, which is its half width
 * and a little air.
 */
const CLIMB = {
  top: 14,
  bottom: 16,
  nameWidth: 100,
  markerGap: 20,
  lineGap: 18,
  pointGap: 10,
  emblem: 28,
};
/** "You are here": a 24px pill, 12px left of the point. */
const HERE = { width: 92, height: 24, gap: 12 } as const;
/** The percentage's line, and the room it needs over the pill before it goes under it. */
const PCT = { lineHeight: 20, gap: 4 } as const;

/**
 * The climb chart (`ClimbChart`) `width` by `height`: six guide lines, Beginner at the bottom to
 * Master at the top, each with a marker and its name at the right; a smooth rising area from the
 * bottom left to "you are here", the right end of the member's line plus `fraction` of the way to
 * the next. The point's height is (step - 1 + fraction) / 5 of the span. `lines` run bottom to
 * top; `reached` is true for the member's rung and those under it. `here` places the pill to the
 * point's left, centred on it; `pct` the percentage over the pill, or under it near the top, and
 * none at Master.
 */
export function climbGeometry(step: RankStep, fraction: number, width: number, height: number) {
  const f = step === 6 ? 0 : Math.min(1, Math.max(0, fraction));
  const top = CLIMB.top;
  const bottom = height - CLIMB.bottom;
  const nameX = width - CLIMB.nameWidth;
  const markerX = nameX - CLIMB.markerGap;
  const lineEnd = markerX - CLIMB.lineGap;
  const x0 = 2;
  const x1 = lineEnd - CLIMB.pointGap;
  const y = (rung: number) => bottom - ((bottom - top) * rung) / 5;

  const lines = ([1, 2, 3, 4, 5, 6] as const).map((rung) => ({
    step: rung,
    y: n(y(rung - 1)),
    reached: rung <= step,
  }));

  const point = { x: n(x1), y: n(y(step - 1 + f)) };
  /** The point's place up the ladder, 0 at Beginner's line to 1 at Master's. */
  const share = (step - 1 + f) / 5;
  const rise = bottom - point.y;
  // one cubic from the bottom left to the point: both control points lie between the two ends in
  // x and in y, so the curve only ever rises, flat at the start and steepening into the point
  const c1 = { x: n(x0 + (x1 - x0) * 0.45), y: n(bottom - rise * 0.08) };
  const c2 = { x: n(x1 - (x1 - x0) * 0.3), y: n(point.y + rise * 0.3) };
  const curve = `M${x0} ${n(bottom)}C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${point.x} ${point.y}`;
  const area = `${curve}L${point.x} ${n(bottom)}Z`;

  const here = {
    x: n(point.x - HERE.gap - HERE.width),
    y: n(point.y - HERE.height / 2),
    width: HERE.width,
    height: HERE.height,
  };
  const above = here.y - PCT.gap - PCT.lineHeight;
  const pct =
    step === 6
      ? null
      : {
          right: n(width - (here.x + here.width)),
          y: n(above >= 0 ? above : here.y + here.height + PCT.gap),
          value: Math.round(f * 100),
        };

  return {
    lines,
    x0,
    lineEnd: n(lineEnd),
    markerX: n(markerX),
    emblem: CLIMB.emblem,
    nameX: n(nameX),
    top,
    bottom: n(bottom),
    point,
    share,
    curve,
    area,
    here,
    pct,
  };
}
