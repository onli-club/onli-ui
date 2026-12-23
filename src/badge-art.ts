import {
  type Art,
  circle,
  compound,
  dot,
  type Fit,
  fitted,
  line,
  n,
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

/** A point `r` from (`cx`, `cy`), at `deg` clockwise from three o'clock. */
const at = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
};

const xy = ([x, y]: readonly [number, number]) => `${n(x)} ${n(y)}`;

/**
 * Part of a ring from `a` to `b` degrees, as an outline. `trim` comes off each end in units rather
 * than degrees, so the space between two parts is as wide at the hub as at the rim.
 */
const arc = (
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  a: number,
  b: number,
  trim = 0,
) => {
  const off = (radius: number) => (Math.asin(trim / radius) * 180) / Math.PI;
  const [o, i] = [off(outer), off(inner)];
  const long = b - a > 180 ? 1 : 0;
  return (
    `M${xy(at(cx, cy, outer, a + o))}A${outer} ${outer} 0 ${long} 1 ${xy(at(cx, cy, outer, b - o))}` +
    `L${xy(at(cx, cy, inner, b - i))}A${inner} ${inner} 0 ${long} 0 ${xy(at(cx, cy, inner, a + i))}Z`
  );
};

/** A five-pointed star, point up, as an outline. */
const star = (cx: number, cy: number, r: number) =>
  `M${Array.from({ length: 10 }, (_, i) => xy(at(cx, cy, i % 2 ? r * 0.48 : r, i * 36 - 90))).join("L")}Z`;

const turned = (body: string, deg: number) => `<g transform="rotate(${deg} 24 24)">${body}</g>`;

/* ------------------------------------------------------------------------------ posts */

const firstPost: Art = (ink) => pictogram("plane", 28, ink, { bold: 5 });

const tenPosts: Art = (ink) =>
  pictogram("plane", 22, ink, { cx: 20, cy: 28, bold: 6 }) +
  pictogram("plane", 12, ink, { cx: 35.5, cy: 14, bold: 8 });

/** A pen nib. */
const columnist: Art = (ink) =>
  turned(
    rect(17.4, 8, 13.2, 4, 1.4, ink) +
      compound(
        ink,
        "M18.4 14H29.6L34 25.4L25 39.4A1.2 1.2 0 0 1 23 39.4L14 25.4Z",
        "M22.8 35V26.9A3.2 3.2 0 1 1 25.2 26.9V35Z",
      ),
    45,
  );

/** A picture on an easel. */
const showcase: Art = (ink) =>
  line("M24 9.6V13M17.6 30L14 38.4M30.4 30L34 38.4", ink, 3.2) +
  compound(
    ink,
    rounded(9.6, 12.4, 28.8, 19, 3),
    rounded(12.8, 15.6, 22.4, 12.6, 0.8),
    "M14.4 28.2L20.6 20.2L24.8 25.2L27.4 22.4L32.8 28.2Z",
  );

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

/** A microphone on its stand. */
const panellist: Art = (ink) =>
  rect(18.6, 8.6, 10.8, 18.4, 5.4, ink) +
  line("M13.4 21.8A10.6 10.6 0 0 0 34.6 21.8M24 32.6V37.6M18.4 38H29.6", ink, 3.2);

/** A door standing open. */
const warmWelcome: Art = (ink) =>
  line("M10 37.4H13.4V13.4A2.6 2.6 0 0 1 16 10.8H32A2.6 2.6 0 0 1 34.6 13.4V37.4H38", ink, 3.2) +
  compound(ink, "M17.4 14.8L28.2 18.6V41L17.4 37.4Z", circle(24.8, 29.4, 1.7));

/** Two rings, each through the other. */
const teamPlayer: Art = (ink) =>
  shape(arc(18.7, 24, 9.8, 6.2, -14, 288), ink) + shape(arc(29.3, 24, 9.8, 6.2, 166, 468), ink);

/** A stopwatch. */
const firstToReply: Art = (ink) =>
  compound(ink, circle(24, 26, 12.4), circle(24, 26, 8.8)) +
  rect(20.4, 8, 7.2, 3.6, 1.4, ink) +
  rect(22.4, 10, 3.2, 4.6, 0, ink) +
  line("M34 14.2L36 16.2M24 26.4L28.4 21.6", ink, 3.2);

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

/** A cricket bat raised, and the ball. */
const halfCentury: Art = (ink) =>
  turned(
    shape(
      "M19.6 5H28.4A2.4 2.4 0 0 1 30.8 7.4V25.6C30.8 28.6 26.6 28 26.2 31.4H21.8C21.4 28 17.2 28.6 17.2 25.6V7.4A2.4 2.4 0 0 1 19.6 5Z",
      ink,
    ) + shape("M21.8 33.2H26.2V41.2A2.2 2.2 0 0 1 21.8 41.2Z", ink),
    35,
  ) + dot(35, 32.6, 4.2, ink);

/** A boomerang on its way back. */
const comeback: Art = (ink) =>
  shape(
    "M27 9.2L18 8.8C11.6 8.6 8.6 11.6 8.8 18L9.2 27H18.3L18.6 24C19 20.6 20.6 19 24 18.6L27 18.3Z" +
      "M29.4 9.3L36.2 9.6A3.8 3.8 0 0 1 36.4 17.2L29.4 18ZM9.3 29.4L9.6 36.2A3.8 3.8 0 0 0 17.2 36.4L18 29.4Z",
    ink,
  ) + line("M24.6 36C30.6 34.8 34.8 30.6 36 24.6", ink, 3);

/** The sun coming over the horizon. */
const earlyRiser: Art = (ink) =>
  shape("M15 30A9 9 0 0 1 33 30Z", ink) +
  rect(9, 32.6, 30, 3.4, 1.7, ink) +
  line(
    [-165, -127, -90, -53, -15]
      .map((a) => `M${xy(at(24, 30, 13, a))}L${xy(at(24, 30, 16.4, a))}`)
      .join(""),
    ink,
    3.2,
  );

/** A crescent moon and a star. */
const nightOwl: Art = (ink) =>
  shape("M35.6 29.4A13.4 13.4 0 1 1 20.4 11A11 11 0 0 0 35.6 29.4Z", ink) +
  shape(
    "M31 10.4C31.6 14 33 15.4 36.6 16C33 16.6 31.6 18 31 21.6C30.4 18 29 16.6 25.4 16C29 15.4 30.4 14 31 10.4Z",
    ink,
  );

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

/** Two arrows, each into the other. */
const worthSharing: Art = (ink) => {
  const half =
    line("M12.4 25V20.8A5 5 0 0 1 17.4 15.8H29", ink, 3.8) +
    shape("M28.6 9.4L38.4 15.8L28.6 22.2Z", ink);
  return half + turned(half, 180);
};

/** A megaphone. */
const talkOfTheClub: Art = (ink) =>
  turned(
    shape(
      "M31.4 11.6V32.4A1.4 1.4 0 0 1 29.4 33.6L19.6 28.4H14A4 4 0 0 1 10 24.4V19.6A4 4 0 0 1 14 15.6H19.6L29.4 10.4A1.4 1.4 0 0 1 31.4 11.6Z",
      ink,
    ) +
      line("M16.8 28L18.8 36", ink, 4.4) +
      shape(arc(31.4, 22, 8, 4.8, -58, 58), ink),
    -14,
  );

/** A rosette, a heart in its middle. */
const crowdFavourite: Art = (ink) =>
  shape(
    "M16.4 30L12.8 40.4L18.4 39L21.6 43L23 33V30ZM31.6 30L35.2 40.4L29.6 39L26.4 43L25 33V30Z",
    ink,
  ) +
  compound(
    ink,
    `M${Array.from({ length: 12 }, (_, i) => {
      const [a, b] = [xy(at(24, 20.6, 11.4, i * 30)), xy(at(24, 20.6, 11.4, i * 30 + 30))];
      return i ? `A3 3 0 0 1 ${b}` : `${a}A3 3 0 0 1 ${b}`;
    }).join("")}Z`,
    "M24 27.4C19.8 24.4 17.6 22.2 17.6 19.4C17.6 17.2 19.2 15.8 21 15.8C22.2 15.8 23.4 16.4 24 17.4C24.6 16.4 25.8 15.8 27 15.8C28.8 15.8 30.4 17.2 30.4 19.4C30.4 22.2 28.2 24.4 24 27.4Z",
  );

/* -------------------------------------------------------------------- learning, events */

/** A notebook on its rings. */
const noteTaker: Art = (ink) =>
  compound(
    ink,
    rounded(13, 9.6, 24, 28.8, 3.8),
    rounded(20.4, 16.4, 11.4, 3, 1.5),
    rounded(20.4, 22.4, 11.4, 3, 1.5),
    rounded(20.4, 28.4, 6.6, 3, 1.5),
  ) + [15, 22.4, 29.8].map((y) => rect(9.4, y, 6.4, 3.2, 1.6, ink)).join("");

/** Three books, one on another. */
const lifelongLearner: Art = (ink) =>
  compound(ink, rounded(9.4, 29.8, 29.2, 8, 2.2), rounded(14.2, 32.4, 12, 2.8, 1.4)) +
  compound(ink, rounded(13, 20, 24, 8, 2.2), rounded(25.4, 22.6, 7, 2.8, 1.4)) +
  compound(ink, rounded(10.6, 10.2, 22, 8, 2.2), rounded(15, 12.8, 9, 2.8, 1.4));

/** A reel, its film running out. */
const officialSelection: Art = (ink) =>
  compound(
    ink,
    circle(23, 23, 13.6),
    ...[0, 1, 2, 3, 4].map((i) => circle(...at(23, 23, 8, i * 72 - 90), 2.9)),
    circle(23, 23, 1.6),
  ) + line("M23 35H37.6", ink, 3.2);

/** A cup, a star on it. */
const awardWinner: Art = (ink) =>
  compound(
    ink,
    "M16.8 9.6H31.2A1.2 1.2 0 0 1 32.4 10.8V18.6C32.4 24.6 28.8 28.4 24 28.4C19.2 28.4 15.6 24.6 15.6 18.6V10.8A1.2 1.2 0 0 1 16.8 9.6Z",
    star(24, 18, 5.6),
  ) +
  line(
    "M15.6 13H11.4V15.4C11.4 19.2 13.4 21.6 16.8 22.2M32.4 13H36.6V15.4C36.6 19.2 34.6 21.6 31.2 22.2",
    ink,
    2.8,
  ) +
  rect(22, 27, 4, 7, 0, ink) +
  rect(15.4, 33.2, 17.2, 4.8, 1.8, ink);

/** A ballot going into its box. */
const firstVote: Art = (ink) =>
  compound(
    ink,
    "M18.4 8.4H29.6A2 2 0 0 1 31.6 10.4V23H16.4V10.4A2 2 0 0 1 18.4 8.4Z",
    "M22.7 20.2L18.6 16L20.4 14.2L22.7 16.5L27.6 11.6L29.4 13.4Z",
  ) + compound(ink, rounded(9.4, 25.2, 29.2, 13, 3), rounded(14.4, 28.4, 19.2, 2.8, 1.4));

/** A ticket. */
const guestList: Art = (ink) =>
  turned(
    compound(
      ink,
      "M11 14.6H27.4A2.8 2.8 0 0 0 33 14.6H37A2.6 2.6 0 0 1 39.6 17.2V30.8A2.6 2.6 0 0 1 37 33.4H33A2.8 2.8 0 0 0 27.4 33.4H11A2.6 2.6 0 0 1 8.4 30.8V17.2A2.6 2.6 0 0 1 11 14.6Z",
      star(18, 24.4, 5.8),
      rounded(28.9, 19.6, 2.6, 3.4, 1.3),
      rounded(28.9, 25, 2.6, 3.4, 1.3),
    ),
    -20,
  );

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

/** One wheel of six parts, one for each craft. */
const allRounder: Art = (ink) =>
  [0, 1, 2, 3, 4, 5]
    .map((i) => shape(arc(24, 24, 14.4, 5, i * 60 - 90, i * 60 - 30, 1.3), ink))
    .join("");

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
  first_vote: firstVote,
  guest_list: guestList,
  all_rounder: allRounder,
  columnist,
  panellist,
  showcase,
  worth_sharing: worthSharing,
  talk_of_the_club: talkOfTheClub,
  crowd_favourite: crowdFavourite,
  half_century: halfCentury,
  comeback,
  early_riser: earlyRiser,
  night_owl: nightOwl,
  warm_welcome: warmWelcome,
  team_player: teamPlayer,
  first_to_reply: firstToReply,
  note_taker: noteTaker,
  lifelong_learner: lifelongLearner,
  official_selection: officialSelection,
  award_winner: awardWinner,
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
  first_vote: [0.87, 0.0, -0.5],
  guest_list: [0.83, 0.0, 0.0],
  all_rounder: [0.92, 0.0, 0.0],
  columnist: [0.98, -1.4, 1.5],
  panellist: [0.88, 0.0, -0.1],
  showcase: [0.86, 0.1, 0.0],
  worth_sharing: [0.93, 0.0, 0.0],
  talk_of_the_club: [0.92, 0.4, 0.3],
  crowd_favourite: [0.78, 0.0, -0.6],
  half_century: [0.82, -2.1, 1.3],
  comeback: [0.86, 1.1, 1.1],
  early_riser: [0.84, 0.0, -1.3],
  night_owl: [1.0, 2.4, -1.3],
  warm_welcome: [0.85, 0.3, -0.9],
  team_player: [0.93, 0.0, 0.0],
  first_to_reply: [0.9, -0.6, 0.5],
  note_taker: [0.86, 0.3, 0.0],
  lifelong_learner: [0.88, 0.1, -0.4],
  official_selection: [0.9, 0.0, 0.6],
  award_winner: [0.95, 0.0, 1.2],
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
