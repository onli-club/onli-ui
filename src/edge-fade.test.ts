import { describe, expect, test } from "bun:test";
import { FADE_RAMP, FADE_STOPS, fadeOpacity } from "./edge-fade";

describe("fadeOpacity", () => {
  test("none at rest, full once the ramp has gone behind the edge", () => {
    expect(fadeOpacity(0)).toBe(0);
    expect(fadeOpacity(FADE_RAMP / 2)).toBe(0.5);
    expect(fadeOpacity(FADE_RAMP)).toBe(1);
    expect(fadeOpacity(FADE_RAMP * 10)).toBe(1);
  });

  test("a part of a pixel, or less than nothing, is none", () => {
    expect(fadeOpacity(0.6)).toBe(0);
    expect(fadeOpacity(-8)).toBe(0);
  });
});

describe("FADE_STOPS", () => {
  test("full at the edge, nothing at the foot", () => {
    expect(FADE_STOPS[0]).toEqual([1, 0]);
    expect(FADE_STOPS.at(-1)).toEqual([0, 100]);
  });

  test("falls all the way, by less at each step, so it has no foot to see", () => {
    const drops = FADE_STOPS.slice(1).map(([strength], i) => FADE_STOPS[i][0] - strength);
    for (const [i, drop] of drops.entries()) {
      expect(drop).toBeGreaterThan(0);
      if (i > 0) expect(drop).toBeLessThan(drops[i - 1]);
    }
  });

  test("halfway in, a quarter is left", () => {
    expect(FADE_STOPS.find(([, at]) => at === 50)?.[0]).toBe(0.25);
  });
});
