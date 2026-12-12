import { describe, expect, test } from "bun:test";
import { PICTOGRAMS } from "./brand-pictograms";
import { isRankKey, rankPlate } from "./rank-art";
import { rankInsigniaSvg } from "./rank-insignia-svg";
import { rankColor } from "./tokens/colors";

const KEYS = ["beginner", "enthusiast", "practitioner", "specialist", "mentor", "master"] as const;

describe("rank emblems", () => {
  test("a rung is its permanent key, own keys only", () => {
    for (const k of KEYS) expect(isRankKey(k)).toBe(true);
    expect(isRankKey("constructor")).toBe(false);
    expect(isRankKey("expert")).toBe(false);
    expect(isRankKey(null)).toBe(false);
  });

  test("a key nobody drew has no emblem", () => {
    expect(rankInsigniaSvg({ rank: "expert" })).toBeUndefined();
  });

  test("each rung's plate is built on its colour on the spectrum", () => {
    KEYS.forEach((k, i) => {
      const step = (i + 1) as 1 | 2 | 3 | 4 | 5 | 6;
      expect(rankPlate(k).base).toBe(rankColor(step));
      expect(rankInsigniaSvg({ rank: k })).toContain(`stop-color="${rankColor(step)}"`);
    });
  });

  test("the emblem is a hexagon with a face gradient, an embossed glyph and a soft shadow", () => {
    const svg = rankInsigniaSvg({ rank: "master" }) ?? "";
    expect(svg).toContain("<linearGradient");
    expect(svg).toContain("<radialGradient");
    expect(svg.match(/<polygon/g)?.length).toBeGreaterThanOrEqual(6);
    expect(svg).toContain("fill-opacity");
  });

  test("it draws without a filter, so native renders it as a browser does", () => {
    for (const k of KEYS) expect(rankInsigniaSvg({ rank: k })).not.toContain("<filter");
  });

  test("every gradient id is unique to its call and every reference finds its definition", () => {
    const a = rankInsigniaSvg({ rank: "mentor" }) ?? "";
    const b = rankInsigniaSvg({ rank: "mentor" }) ?? "";
    const ids = (svg: string) => [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids(a).some((id) => ids(b).includes(id))).toBe(false);
    for (const svg of [a, b]) {
      const defined = ids(svg);
      for (const ref of svg.matchAll(/url\(#([^)]+)\)/g)) expect(defined).toContain(ref[1]);
    }
  });
});

describe("brand pictograms", () => {
  test("each has paths and a measured box", () => {
    for (const p of Object.values(PICTOGRAMS)) {
      expect(p.d.length).toBeGreaterThan(0);
      expect(p.box[2]).toBeGreaterThan(0);
      expect(p.box[3]).toBeGreaterThan(0);
    }
  });
});
