import { describe, expect, test } from "bun:test";
import { hasBadgeArt } from "./badge-art";
import { badgeMedalSvg } from "./badge-medal-svg";
import { semantic } from "./tokens/colors";

const SEEDED = [
  "first_post",
  "ten_posts",
  "first_comment",
  "fifty_comments",
  "conversation_starter",
  "warming_up",
  "consistent",
  "committed",
  "relentless",
  "year_one",
  "useful",
  "helpful",
  "the_answer",
  "indispensable",
  "profile_complete",
  "staff",
  "founding_member",
  "channel_explorer",
  "craft_ai_film_making",
  "craft_ai_for_business",
  "craft_ai_image_generation",
  "craft_automation_agents",
  "craft_prompt_engineering",
  "craft_vibe_coding",
  "first_vote",
  "guest_list",
  "all_rounder",
  "columnist",
  "panellist",
  "showcase",
  "worth_sharing",
  "talk_of_the_club",
  "crowd_favourite",
  "half_century",
  "comeback",
  "early_riser",
  "night_owl",
  "warm_welcome",
  "team_player",
  "first_to_reply",
  "note_taker",
  "lifelong_learner",
  "official_selection",
  "award_winner",
];
const RARITIES = ["common", "uncommon", "rare", "legendary"] as const;

const medal = (over: Partial<Parameters<typeof badgeMedalSvg>[0]> = {}) =>
  badgeMedalSvg({ code: "first_post", icon: "award", rarity: "common", ...over });

describe("badge art", () => {
  test("every seeded badge has a drawing, and so does any course's", () => {
    for (const code of SEEDED) expect(hasBadgeArt(code)).toBe(true);
    expect(hasBadgeArt("course_complete_ai-film-makers")).toBe(true);
  });

  test("a code nobody drew, or a prototype name, has none", () => {
    expect(hasBadgeArt("new_badge")).toBe(false);
    expect(hasBadgeArt("constructor")).toBe(false);
    expect(hasBadgeArt(null)).toBe(false);
  });
});

describe("badgeMedalSvg", () => {
  test("never carries a defs block, a clip or a url reference, whatever it draws", () => {
    for (const code of [...SEEDED, "course_complete_x", "new_badge"]) {
      for (const rarity of RARITIES) {
        for (const earned of [true, false]) {
          const svg = medal({ code, rarity, earned });
          expect(svg).not.toContain("<defs");
          expect(svg).not.toContain("clip");
          expect(svg).not.toContain("url(");
        }
      }
    }
  });

  test("the disc is the rarity and climbs the brand's blue: white, pale blue, Club Blue", () => {
    expect(medal({ rarity: "common" })).toContain(`fill="${semantic.paper}"`);
    expect(medal({ rarity: "uncommon" })).toContain(`fill="${semantic["brand-subtle"]}"`);
    expect(medal({ rarity: "rare" })).toContain(`fill="${semantic.brand}"`);
  });

  test("no medal is ever a black disc", () => {
    for (const rarity of RARITIES) {
      const disc = medal({ rarity }).match(/<circle[^>]*>/)?.[0] ?? "";
      expect(disc).not.toContain(`fill="${semantic.ink}"`);
      expect(disc).not.toContain('fill="#000000"');
    }
  });

  test("the drawing is Club Blue on the pale disc, white on Club Blue, black on paper and the spectrum", () => {
    expect(medal({ rarity: "uncommon", code: "relentless" })).toContain(`fill="${semantic.brand}"`);
    expect(medal({ rarity: "rare", code: "relentless" })).toContain('fill="#FFFFFF"');
    expect(medal({ rarity: "common", code: "relentless" })).toContain(`fill="${semantic.ink}"`);
    expect(medal({ rarity: "legendary", code: "relentless" })).toContain(`fill="${semantic.ink}"`);
  });

  test("legendary is a smooth gradient: dozens of thin bands from red to Club Blue, not stripes", () => {
    const svg = medal({ rarity: "legendary" });
    const bands = [...svg.matchAll(/<(?:path|circle)[^>]*fill="(#[0-9a-f]{6})"/gi)].map(
      (m) => m[1],
    );
    expect(bands.length).toBeGreaterThanOrEqual(40);
    expect(new Set(bands).size).toBeGreaterThan(30);
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    const [r0, g0, b0] = rgb(bands[0]);
    // the disc's 48 bands come first, the drawing after them
    const [r1, g1, b1] = rgb(bands[47]);
    expect(r0).toBeGreaterThan(200); // starts red
    expect(g0 + b0).toBeLessThan(200);
    expect(b1).toBeGreaterThan(r1 + 100); // ends Club Blue
    expect(b1).toBeGreaterThan(g1 + 100);
  });

  test("the disc is centred in its box and nothing sits at its corner", () => {
    for (const rarity of RARITIES) {
      const svg = medal({ rarity });
      expect(svg).toContain('viewBox="0 0 48 48"');
      expect(svg).toContain('cx="24" cy="24"');
      expect(svg).not.toContain('width="10" height="10"');
    }
  });

  test("not yet earned is a dashed empty place with the drawing in grey, whatever the rarity", () => {
    const svg = medal({ earned: false, rarity: "legendary" });
    expect(svg).toContain("stroke-dasharray");
    expect(svg).not.toContain("#E7524C");
    expect(svg).not.toContain(semantic.brand);
  });

  test("a badge with no drawing falls back to its glyph in the same disc", () => {
    const svg = medal({ code: "new_badge", icon: "flame", rarity: "rare" });
    expect(svg).toContain("<g transform");
    expect(svg).toContain(`fill="${semantic.brand}"`);
  });
});
