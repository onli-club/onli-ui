import { describe, expect, test } from "bun:test";
import {
  capOvershoot,
  pillKeeps,
  pillReach,
  type Span,
  springAt,
  springCurve,
  stretchTo,
} from "./spring";

describe("springCurve", () => {
  const { duration, points } = springCurve(0.35, 0.4);

  test("starts still and lands exactly where it stops", () => {
    expect(points[0]).toBe(0);
    expect(points.at(-1)).toBe(1);
    expect(points).toHaveLength(97);
  });

  test("overshoots by about 7% once and settles within the run", () => {
    expect(Math.max(...points)).toBeCloseTo(1.068, 2);
    const top = points.indexOf(Math.max(...points));
    expect(Math.min(...points.slice(top))).toBeGreaterThan(0.99);
    expect(Math.abs(points[points.length - 2] - 1)).toBeLessThan(0.003);
    expect(duration).toBe(636);
  });

  test("rises without wobbling on its way up to the top", () => {
    const top = points.indexOf(Math.max(...points));
    for (let i = 1; i <= top; i++) expect(points[i]).toBeGreaterThan(points[i - 1]);
  });

  test("to its arrival, runs the same start and stops at its first reach of the mark", () => {
    const arrive = springCurve(0.35, 0.4, "arrival");
    expect(arrive.duration).toBe(191);
    expect(Math.max(...arrive.points)).toBe(1);
    expect(arrive.points.at(-1)).toBe(1);
    for (let i = 1; i < arrive.points.length; i++)
      expect(arrive.points[i]).toBeGreaterThan(arrive.points[i - 1]);
    // the same spring: halfway through its time it is where the whole one is at that moment
    const half = points[Math.round((points.length - 1) * (96 / duration))];
    expect(arrive.points[48]).toBeCloseTo(half, 1);
  });

  test("does not overshoot with almost no bounce", () => {
    expect(Math.max(...springCurve(0.0001, 0.4).points)).toBeLessThanOrEqual(1.0001);
  });
});

describe("capOvershoot", () => {
  const { points } = springCurve(0.35, 0.4);
  const first = points.findIndex((p) => p >= 1);

  test("keeps the rise and scales what runs past 1", () => {
    const half = capOvershoot(points, 0.5);
    expect(half.slice(0, first)).toEqual(points.slice(0, first));
    expect(Math.max(...half) - 1).toBeCloseTo((Math.max(...points) - 1) / 2, 6);
    expect(half.at(-1)).toBe(1);
  });

  test("stops at 1 with none kept", () => {
    expect(capOvershoot(points, 0).slice(first)).toEqual(points.slice(first).map(() => 1));
  });
});

describe("springAt", () => {
  test("reads the curve between its points, and holds at either end", () => {
    const points = [0, 0.5, 1];
    expect(springAt(points, 0.25)).toBe(0.25);
    expect(springAt(points, 0.75)).toBe(0.75);
    expect(springAt(points, -1)).toBe(0);
    expect(springAt(points, 2)).toBe(1);
  });
});

describe("stretchTo", () => {
  test("stretches a view from its left edge across a width", () => {
    const { x, sx } = stretchTo(10, 50, 100);
    // scaled about its centre: 50 - 50 * sx is where its left edge lands before the move
    expect(50 + x - 50 * sx).toBe(10);
    expect(50 + x + 50 * sx).toBe(60);
  });
});

describe("pillReach", () => {
  test("reaches three quarters of the way between the ends' centres", () => {
    expect(pillReach(147, 46)).toBeCloseTo(75.75, 6);
    expect(pillReach(46, 46)).toBe(0);
    expect(pillReach(30, 46)).toBe(0);
  });
});

describe("pillKeeps", () => {
  const over = 0.068;
  // the dock from `md`: Community, Learn, Members, Profile, 2 apart
  const places = [
    { x: 0, width: 144 },
    { x: 146, width: 102 },
    { x: 250, width: 126 },
    { x: 378, width: 104 },
  ];
  const keeps = (from: number, to: number) =>
    pillKeeps(
      places[from],
      places[to],
      482,
      over,
      to === 3 ? { left: 6, right: 14 } : { left: 18, right: 18 },
    );

  test("keeps the whole bounce where the row has room, none at its ends", () => {
    expect(keeps(0, 2).right).toBe(1);
    expect(keeps(0, 3).right).toBe(0);
    expect(keeps(3, 0).left).toBe(0);
    // Profile's photo leaves its end behind 3px to sink into
    expect(keeps(0, 3).left * over * 378).toBeCloseTo(3, 6);
  });
});

/**
 * A pill drawn as `SpringPill` draws it, moving between the places of a row: its ends each on the
 * spring keeping their share of its overshoot (`pillKeeps`), its middle pieces' reach on the whole
 * spring, every move starting from where the last one has them.
 */
function sweep(places: Span[], height: number, pad: (place: number) => number) {
  const { duration, points } = springCurve(0.35, 0.4);
  const over = Math.max(...points) - 1;
  const end = Math.max(...places.map((p) => p.x + p.width));
  const edges = (p: Span): [number, number] => [p.x, p.x + p.width];
  const reachOf = (p: Span) => pillReach(p.width, height);
  type State = { left: number; right: number; reach: number };
  const at = (start: State, from: number, to: number, ms: number): State => {
    const keeps = pillKeeps(places[from], places[to], end, over, {
      left: pad(to),
      right: pad(to),
    });
    const share = ms / duration;
    const [l, r] = edges(places[to]);
    return {
      left: start.left + (l - start.left) * springAt(capOvershoot(points, keeps.left), share),
      right: start.right + (r - start.right) * springAt(capOvershoot(points, keeps.right), share),
      reach: start.reach + (reachOf(places[to]) - start.reach) * springAt(points, share),
    };
  };
  const rest = (p: number): State => ({
    left: places[p].x,
    right: edges(places[p])[1],
    reach: reachOf(places[p]),
  });
  const check = (s: State, to: number, right: boolean) => {
    expect(s.left).toBeGreaterThanOrEqual(-0.1);
    expect(s.right).toBeLessThanOrEqual(end + 0.1);
    const between = s.right - s.left - height;
    // the middle pieces meet
    expect(2 * s.reach).toBeGreaterThanOrEqual(between - 0.1);
    // and a piece past the other end's centre pokes out of its round end by under half a pixel
    const past = Math.max(0, s.reach - between);
    const half = height / 2;
    expect(half - Math.sqrt(Math.max(0, half * half - past * past))).toBeLessThan(0.5);
    const sink = right ? s.left - places[to].x : places[to].x + places[to].width - s.right;
    return sink;
  };
  return { duration, rest, at, check, pad, count: places.length };
}

describe("a pill moving on the spring", () => {
  const rows = {
    // the dock from `md`: Community, Learn, Members, Profile, 2 apart
    dock: sweep(
      [
        { x: 0, width: 144 },
        { x: 146, width: 102 },
        { x: 250, width: 126 },
        { x: 378, width: 104 },
      ],
      48,
      (p) => (p === 3 ? 6 : 18),
    ),
    // a switch's options, 4 apart
    switch: sweep(
      [
        { x: 0, width: 62 },
        { x: 66, width: 96 },
        { x: 166, width: 71 },
      ],
      28,
      () => 16,
    ),
    // a small switch's short options
    small: sweep(
      [
        { x: 0, width: 46 },
        { x: 50, width: 52 },
        { x: 106, width: 49 },
      ],
      28,
      () => 12,
    ),
  };

  for (const [name, row] of Object.entries(rows))
    test(`${name}: stays in its row, whole, clear of what its place holds, and lands`, () => {
      for (let from = 0; from < row.count; from++)
        for (let to = 0; to < row.count; to++) {
          if (from === to) continue;
          for (let ms = 0; ms <= row.duration; ms += 4) {
            const sink = row.check(row.at(row.rest(from), from, to, ms), to, to > from);
            expect(sink).toBeLessThanOrEqual(row.pad(to) / 2 + 0.1);
          }
          expect(row.at(row.rest(from), from, to, row.duration)).toEqual(row.rest(to));
        }
    });

  for (const [name, row] of Object.entries(rows))
    test(`${name}: stays whole when a second move takes over from the first`, () => {
      for (let a = 0; a < row.count; a++)
        for (let b = 0; b < row.count; b++)
          for (let c = 0; c < row.count; c++) {
            if (a === b || b === c) continue;
            for (const cut of [20, 60, 120, 200, 320]) {
              const start = row.at(row.rest(a), a, b, cut);
              for (let ms = 0; ms <= row.duration; ms += 4)
                row.check(row.at(start, b, c, ms), c, c > b);
            }
          }
    });
});
