import {
  type Art,
  circle,
  compound,
  dot,
  type Fit,
  fitted,
  line,
  rect,
  rounded,
  shape,
} from "./art";
import { pictogram } from "./brand-pictograms";

/**
 * One drawing per badge, keyed by the badge's permanent `code`; a per-course badge,
 * `course_complete_<slug>`, is minted at runtime and shares one. BRANDING.md §17.
 *
 * Where the brand already owns a symbol the drawing IS that pictogram (`brand-pictograms.ts`): the
 * paper plane for a post, the zigzag for a streak, the compass, the gem, the star, the spark, the
 * stacked ovals of the club. Only what the brand has no symbol for is drawn here, in the same
 * idiom: heavy, solid, soft cut-outs, nothing thinner than ~2.4 units (2px at 40px).
 *
 * A drawing is one flat colour. Its cut-outs are real holes (`compound`), so it takes the disc
 * behind it, whatever that is. No `<defs>` and no `url(#…)`, the hard rule the medal follows.
 * Authored in the 48-unit box with the subject inside 11 to 37.
 */

/** A speech bubble with its tail at the bottom left, as an outline. */
const bubble = (x: number, y: number, w: number, h: number, r: number, tail = true) =>
  tail
    ? `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + 14}L${x + 6.5} ${y + h + 5.5}V${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
    : rounded(x, y, w, h, r);

/* ------------------------------------------------------------------------------ posts */

const firstPost: Art = (ink) => pictogram("plane", 28, ink, { bold: 5 });

const tenPosts: Art = (ink) =>
  pictogram("plane", 22, ink, { cx: 20, cy: 28, bold: 6 }) +
  pictogram("plane", 12, ink, { cx: 35.5, cy: 14, bold: 8 });

/* -------------------------------------------------------------------------- comments */

const firstComment: Art = (ink) =>
  compound(
    ink,
    bubble(10, 11, 28, 19, 4.5),
    rounded(15, 16.4, 18, 3.2, 1.6),
    rounded(15, 22.4, 11, 3.2, 1.6),
  );

const fiftyComments: Art = (ink) =>
  compound(ink, rounded(9, 9, 17, 12, 4)) + compound(ink, bubble(17, 22, 22, 14, 4.5));

const conversationStarter: Art = (ink) =>
  compound(
    ink,
    bubble(9, 11, 30, 21, 5),
    circle(17, 21.5, 2.6),
    circle(24, 21.5, 2.6),
    circle(31, 21.5, 2.6),
  );

/* ---------------------------------------------------------------------------- streaks */

const warmingUp: Art = (ink) =>
  compound(
    ink,
    "M24 10.5C27.8 15 33 18.8 33 25.6C33 31 29 35.5 24 35.5C19 35.5 15 31 15 25.6C15 21.6 17.2 19.4 19.6 16.4C20.6 18.6 21.8 19.6 23 20.2C22.6 16.8 22.9 13.6 24 10.5Z",
    "M24 31.4C21.8 31.4 20.4 29.8 20.4 28C20.4 25.8 22.6 24.6 24 22.2C25.4 24.6 27.6 25.8 27.6 28C27.6 29.8 26.2 31.4 24 31.4Z",
  );

const consistent: Art = (ink) => pictogram("zigzag", 28, ink, { bold: 5 });

const committed: Art = (ink) => pictogram("arrow", 26, ink, { bold: 8 });

const relentless: Art = (ink) =>
  shape("M8 36.5L18.5 14.5L24.6 25L29.4 17.4L40 36.5Z", ink) + line("M8 36.5L40 36.5", ink, 2.4);

const yearOne: Art = (ink) => pictogram("star", 30, ink, { bold: 4 });

/* ------------------------------------------------------------------------------ impact */

const useful: Art = (ink) =>
  shape(
    "M24 36C15.4 30.2 11.6 25.8 11.6 21C11.6 17 14.6 14.2 18.4 14.2C20.8 14.2 22.8 15.4 24 17.2C25.2 15.4 27.2 14.2 29.6 14.2C33.4 14.2 36.4 17 36.4 21C36.4 25.8 32.6 30.2 24 36Z",
    ink,
  );

const helpful: Art = (ink) => pictogram("clover", 28, ink, { bold: 5 });

const theAnswer: Art = (ink) => pictogram("sparkle", 32, ink, { bold: 8 });

const indispensable: Art = (ink) => pictogram("gem", 30, ink, { bold: 4 });

/* --------------------------------------------------------------------------- identity */

const profileComplete: Art = (ink) =>
  dot(24, 17.4, 5.8, ink) + shape("M12.6 36C13.4 29.2 18 25 24 25C30 25 34.6 29.2 35.4 36Z", ink);

const staff: Art = (ink) => pictogram("spark", 34, ink, { bold: 2 });

const foundingMember: Art = (ink) => pictogram("club", 30, ink, { bold: 1 });

/* ------------------------------------------------------------------------------ craft */

const channelExplorer: Art = (ink) => pictogram("compass", 30, ink, { bold: 4 });

const courseComplete: Art = (ink) =>
  shape("M24 11L39.5 18.8L24 26.6L8.5 18.8Z", ink) +
  shape("M15 25.2V30C15 32.6 19 35 24 35C29 35 33 32.6 33 30V25.2L24 29.8Z", ink) +
  rect(35.8, 19.6, 2.8, 8, 1.4, ink) +
  rect(34.9, 27.4, 4.6, 4.2, 1.8, ink);

const craftFilm: Art = (ink) =>
  rect(10, 25, 28, 13, 3, ink) +
  compound(
    ink,
    "M10 21L35.6 13.2L37.8 19.8L12.2 23.4Z",
    "M16.4 20.2L19.6 19.2L21.2 21.8L18 22.6Z",
    "M24.6 17.8L27.8 16.8L29.4 19.4L26.2 20.2Z",
  );

const craftBusiness: Art = (ink) => pictogram("globe", 30, ink, { bold: 4 });

const craftImage: Art = (ink) =>
  compound(
    ink,
    rounded(9.5, 11.5, 29, 25, 4.5),
    circle(31, 19.6, 3),
    "M13.4 32.4L20.6 23.6L25.4 29.4L28.6 25.8L34.6 32.4Z",
  );

const craftAgents: Art = (ink) =>
  line("M24 14.4L14 32.6M24 14.4L34 32.6M14 32.6H34", ink, 3) +
  dot(24, 14, 5, ink) +
  dot(13.4, 33, 5, ink) +
  dot(34.6, 33, 5, ink);

const craftPrompt: Art = (ink) =>
  line("M12 15.4L23.6 24L12 32.6", ink, 4.2) + line("M26.6 34.4H38", ink, 4.2);

const craftCode: Art = (ink) =>
  line("M17.6 16.6L9.8 24L17.6 31.4", ink, 3.8) +
  line("M30.4 16.6L38.2 24L30.4 31.4", ink, 3.8) +
  line("M26.4 14.6L21.6 33.4", ink, 3.4);

/** Drawing for every badge in the seeded catalogue. */
const ART = {
  first_post: firstPost,
  ten_posts: tenPosts,
  first_comment: firstComment,
  fifty_comments: fiftyComments,
  conversation_starter: conversationStarter,
  warming_up: warmingUp,
  consistent,
  committed,
  relentless,
  year_one: yearOne,
  useful,
  helpful,
  the_answer: theAnswer,
  indispensable,
  profile_complete: profileComplete,
  staff,
  founding_member: foundingMember,
  channel_explorer: channelExplorer,
  course_complete: courseComplete,
  craft_ai_film_making: craftFilm,
  craft_ai_for_business: craftBusiness,
  craft_ai_image_generation: craftImage,
  craft_automation_agents: craftAgents,
  craft_prompt_engineering: craftPrompt,
  craft_vibe_coding: craftCode,
} satisfies Record<string, Art>;

/**
 * Where each drawing sits in its disc, measured rather than judged by eye: each was rendered, its
 * bounding box and centre of mass found, and the point halfway between them (what the eye centres
 * on: a triangle reads centred nearer its mass than its box) moved to the disc's centre, with a
 * scale that brings every drawing to a similar visual weight and keeps it inside the disc. The
 * shift is capped at 2.5 units. Redo it when a drawing changes: render, measure, update.
 */
const FIT: Record<keyof typeof ART, Fit> = {
  first_post: [1.04, 0.1, 2.2],
  ten_posts: [0.87, -0.4, 1.5],
  first_comment: [0.9, 0.0, 1.7],
  fifty_comments: [0.84, 0.0, -0.5],
  conversation_starter: [0.9, 0.1, 0.8],
  warming_up: [1.1, -0.1, 0.2],
  consistent: [0.96, -0.3, -0.3],
  committed: [0.95, -1.5, 1.5],
  relentless: [0.89, 0.2, -3.4],
  year_one: [0.84, -0.1, -0.1],
  useful: [0.9, 0.0, -0.2],
  helpful: [0.9, 0.4, 0.4],
  the_answer: [0.78, 0.0, 0.1],
  indispensable: [0.96, 0.5, 1.6],
  profile_complete: [1.0, 0.0, -1.1],
  staff: [0.88, 0.7, -0.9],
  founding_member: [0.9, 0.3, 0.7],
  channel_explorer: [0.85, -0.1, -0.1],
  course_complete: [0.9, -0.5, 0.9],
  craft_ai_film_making: [0.9, -0.2, -2.5],
  craft_ai_for_business: [0.86, 0.3, 0.3],
  craft_ai_image_generation: [0.9, 0.1, 0.3],
  craft_automation_agents: [0.87, 0.0, -0.9],
  craft_prompt_engineering: [0.97, 0.5, -2.0],
  craft_vibe_coding: [0.95, 0.0, 0.0],
};

/** The per-course badge's code is `course_complete_<slug>` (`courseBadgeCode`, server). */
const COURSE_PREFIX = "course_complete_";

/** The drawing a code is keyed by: its own, or the course drawing for any course's badge. */
function artKey(code: string | null | undefined): keyof typeof ART | undefined {
  if (!code) return undefined;
  if (Object.hasOwn(ART, code)) return code as keyof typeof ART;
  return code.startsWith(COURSE_PREFIX) ? "course_complete" : undefined;
}

/** Own keys only: 'constructor' and the other prototype names are not badges. */
export function hasBadgeArt(code: string | null | undefined): boolean {
  return artKey(code) !== undefined;
}

/** The drawing's body in `ink`, or undefined for a badge with no artwork yet (staff add one at runtime). */
export function badgeArt(code: string | null | undefined, ink: string): string | undefined {
  const key = artKey(code);
  return key ? fitted(ART[key](ink), FIT[key]) : undefined;
}
