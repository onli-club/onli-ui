import { describe, expect, test } from "bun:test";
import { climbGeometry, ringArcs, spectrumAt } from "./progress-art";
import { semantic } from "./tokens/colors";

describe("spectrumAt", () => {
  test("runs from Beginner's yellow to Club Blue through the six rank colours", () => {
    expect(spectrumAt(0)).toBe(semantic["rank-1"]);
    expect([0.2, 0.4, 0.6, 0.8].map(spectrumAt)).toEqual([
      semantic["rank-2"],
      semantic["rank-3"],
      semantic["rank-4"],
      semantic["rank-5"],
    ]);
    expect(spectrumAt(1)).toBe(semantic["rank-6"]);
  });

  test("blends between two stops and clamps past the ends", () => {
    // about halfway between #F7D117 and #F6C622
    expect(spectrumAt(1 / 60)).toBe("#F6CB1D");
    expect(spectrumAt(-1)).toBe(semantic["rank-1"]);
    expect(spectrumAt(2)).toBe(semantic["rank-6"]);
  });
});

describe("ringArcs", () => {
  test("centres the track inside the box, the stroke within it", () => {
    const ring = ringArcs(44, 4, 0.5);
    expect(ring.c).toBe(22);
    expect(ring.r).toBe(20);
  });

  test("draws nothing at 0 and a whole turn without caps at 1", () => {
    expect(ringArcs(44, 4, 0).arcs).toHaveLength(0);
    const full = ringArcs(44, 4, 1);
    expect(full.arcs).toHaveLength(48);
    expect(full.ends).toHaveLength(0);
    expect(full.arcs[0].d.startsWith("M22 2A20 20 0 0 1")).toBe(true);
  });

  test("starts at the top, runs clockwise and colours the arc as it climbs", () => {
    const half = ringArcs(44, 4, 0.5);
    expect(half.arcs).toHaveLength(24);
    expect(half.arcs.at(-1)?.d.endsWith("22 42")).toBe(true);
    expect(half.ends).toEqual([
      { x: 22, y: 2, color: semantic["rank-1"] },
      { x: 22, y: 42, color: spectrumAt(0.5) },
    ]);
    expect(half.arcs[0].color).toBe(spectrumAt(0.5 / 48));
  });

  test("clamps the value", () => {
    expect(ringArcs(44, 4, 3).arcs).toHaveLength(48);
    expect(ringArcs(44, 4, -1).arcs).toHaveLength(0);
  });
});

describe("climbGeometry", () => {
  const W = 300;
  const H = 190;

  test("lays six guide lines evenly, Beginner at the bottom and Master at the top", () => {
    const g = climbGeometry(3, 0.62, W, H);
    expect(g.lines.map((l) => l.y)).toEqual([174, 142, 110, 78, 46, 14]);
    expect(g.lines.map((l) => l.reached)).toEqual([true, true, true, false, false, false]);
    // the emblem is 28 across: its centre 20 left of the name, the guide line 18 short of the centre
    expect([g.nameX, g.markerX, g.lineEnd]).toEqual([200, 180, 162]);
    expect(g.emblem).toBe(28);
  });

  test("puts a new member on the bottom line, the pill to the left and the percentage over it", () => {
    const g = climbGeometry(1, 0, W, H);
    expect(g.point).toEqual({ x: 152, y: 174 });
    expect(g.area).toBe("M2 174C69.5 174 107 174 152 174L152 174Z");
    expect(g.here).toEqual({ x: 48, y: 162, width: 92, height: 24 });
    expect(g.pct).toEqual({ right: 160, y: 138, value: 0 });
    expect(g.lines.map((l) => l.reached)).toEqual([true, false, false, false, false, false]);
  });

  test("raises a Practitioner 62% of the way to Specialist by 2.62 of five spans", () => {
    const g = climbGeometry(3, 0.62, W, H);
    expect(g.point).toEqual({ x: 152, y: 90.16 });
    expect(g.curve).toBe("M2 174C69.5 167.29 107 115.31 152 90.16");
    expect(g.pct?.value).toBe(62);
    expect(g.pct?.y).toBe(54.16);
  });

  test("sets a Master on the top line and drops the percentage", () => {
    const g = climbGeometry(6, 0.4, W, H);
    expect(g.point).toEqual({ x: 152, y: 14 });
    expect(g.pct).toBeNull();
    expect(g.lines.every((l) => l.reached)).toBe(true);
  });

  test("moves the percentage under the pill where there is no room above it", () => {
    const g = climbGeometry(5, 0.9, W, H);
    expect(g.here.y).toBeLessThan(24);
    expect(g.pct?.y).toBe(g.here.y + g.here.height + 4);
  });
});
