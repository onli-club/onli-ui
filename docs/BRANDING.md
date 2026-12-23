# Onli rebrand: implementation spec

Written 2026-11-24. This is the source of truth for the `branding` branches of `onli-ui`,
`onli-app` and `onli-admin`. Reviewer: Fable. Implementer: Opus.

Status:
- **Direction under revision (2026-11-25).** The founder saw Tasks 1 to 2c running and does
  not accept the look: the UI is too large, black dominates and blue is barely visible, the
  Bleur Neue capitals on section labels read as odd, and the whole is less friendly than what
  it replaced. Sections 2 to 5 describe what was built, not what will ship. Nothing below
  rolls further until a revised look is agreed on one live screen.
- Tasks 1, 2a, 2b, 2c: built and reviewed (checks green, seen on screen in part).
- Task 3 (`onli-admin`): built 2026-11-25, then stopped before review. Lint, the sibling
  typecheck and the 291 tests pass as it stands. Not reviewed, not seen on screen.
- Direction 2 (§7, the kit, the app shell, the feed and the post page's comments): built
  2026-11-25; awaiting review and the founder's look in his running app (Expo needs a restart
  with `-c`, since the preset changed). Review round 1 removed the `name` variant and
  `ListRow name` (names are `subheading`).
- Direction 2.1 (§7.8): built 2026-11-25 on the same surface: Garet at 440 and 480 under the
  new family names, the type scale a step down, `ink` `#111113` with the logo still pure black,
  the softer lines and sunken fill, and the smaller bars, rows and controls. Checks green; not
  yet seen on screen. Expo needs a restart with `-c`. Where §7.3 to §7.5 give the older sizes
  and weights, §7.8 wins.

- **Direction 3 (§8, 2026-11-25): the look that ships.** Himanshu chose iteration 5 of the feed
  mock-ups (`brand-mockups/feed/`). It supersedes §7 where they disagree. First build: kit,
  shell and feed only, built on the unreviewed Direction 2.1 code.
- Direction 3 first build: built 2026-11-25 (kit, shell, feed, desktop and phone). Kit lint,
  typecheck and its new `bun run test` (15 tests) pass and a second `generate` leaves no diff;
  app lint and sibling typecheck pass; admin lint, sibling typecheck and its 291 tests pass.
  Not reviewed, not seen on screen; Expo needs a restart with `-c` (the preset changed). What
  differs from §8 as written, and what was not built, is §8.8.
- Hero carousel (§9): built 2026-11-25 as `Highlights` in onli-app, replacing `CourseHero`. Kit
  gains one token (`brand-on-ink`); onli-app gains `bun run test` (22 tests over its pure files).
  Checks green; not reviewed, not seen on screen; Expo needs a restart with `-c`. Differences
  from §9 as written are §9.4.
- **Layout (§10, 2026-11-25): approved from mock-ups, not built.** Home and a channel page as
  "club, feed, desk", after whole-page scrolling on the web
  (`onli-app/docs/PAGE-SCROLL-2026-11-25.md`), which is built and reviewed first.
- **One look per thing (§16, 2026-11-27):** one look for each thing that appears in many places.
  Built in onli-app and the kit (`Segmented` loses `brand` and gets quiet counts; `SectionLabel`
  and `SectionHeading` restyled; the `FIELD` and `FIELD_FOCUSED` recipes; no token changed, so no
  `generate` and no `-c`). Where each rule was applied is the Status note of
  `onli-app/docs/LOOKS-2026-11-27.md`. Where §11 to §15 draw these otherwise, §16 wins.
- **Placement (§15, 2026-11-27):** three page kinds on the desktop, one title height, Back on
  every pushed page and Settings as a single column. Built in onli-app only (no kit change); the
  spec and its status are `onli-app/docs/PLACEMENT-2026-11-27.md`. Where §11 to §14 place a
  column or a title otherwise, §15 wins.
- **Members and leaderboard (§14, 2026-11-27):** Himanshu approved the design in
  `brand-mockups/climb-next/` (`leaderboard*.html`, `top-members-desk*.html`,
  `top-members-states.html`, `leaderboard-phone.html`): a Members page with a leaderboard (ranks
  and streaks, All time and This month, a podium and a list) and a "Top members" panel second in
  the desk. This reverses the old "no leaderboards" rule by his decision. Events are NOT part of
  it. Built as a server task (two read-only endpoints) and an app task in parallel.
  **App half built 2026-11-27** in onli-app with one kit change (`Segmented` gains the `brand` look
  and `small`; no token changed, so no `generate` diff and no `-c` needed): the `(members)` tab and
  `/members` (leaderboard card, How places are decided, Your people, the phone teaser, the
  directory), the dock's Members place, Top members second on the desk. App lint, the sibling
  typecheck and its 91 tests pass; kit lint, typecheck, its 11 tests and two `generate` runs with no
  diff pass; admin's sibling typecheck and 291 tests pass. Seen at 1440x900, 1280x800, 1100x800,
  390x844 and 360x780 through a page-only stand-in for the two endpoints (the dev data lists no
  eligible member); not reviewed. Where it differs is §14.5.
- **The climb, second pass (§13, 2026-11-26):** Himanshu asked for four fixes and approved the
  mock-ups in `brand-mockups/climb-next/`: a hover and press system that adds instead of
  subtracting (pale blue wash on rows in cards), a top bar with a centred search field and a bell
  with its Activity panel (Search and Activity leave the dock), the banner carousel back on Home
  under the composer, and doors for Events and Members (dock entries that appear when the
  features exist). Built in four steps: hover, server pinned endpoint, top bar and dock,
  carousel.
  **Step 1, hover and press (§13.1), built 2026-11-26** in the kit and onli-app: new and redefined
  tokens (`generate` run), the shared components and every app pressable on the system, no
  `hover:opacity` left. Kit lint, typecheck, its 11 tests and a second `generate` with no diff
  pass; app lint, the sibling typecheck and its 37 tests pass; admin's sibling typecheck and 291
  tests pass. Hover states measured in the running app with the new CSS injected (Expo still had
  the old preset); not reviewed. Expo needs a restart with `-c`. Where it differs is §13.6.
  **Step 2, top bar and dock (§13.2), built 2026-11-26** in onli-app only (no kit change, no
  `generate`, so no `-c` needed): the centred search field with its dropdown, the bell with the
  Activity panel, the dock's items as data (three places now), no dock place on Search and
  Activity, the phone header with search and the bell, and `/search?q=`. App lint, the sibling
  typecheck and its 53 tests pass; admin's sibling typecheck and 291 tests pass, untouched. Seen in
  the running app at 1440x900, 1280x800, 1100x800, 390x844 and 360x780; not reviewed. Where it
  differs is §13.7.
  **Step 3, the banner carousel (§13.3), built 2026-11-26** in onli-app with one kit change
  (`Ring` takes `onColor`; no token changed, so no `generate` diff and no `-c` needed): `Highlights`
  under Home's composer in place of the chips, with the pinned Team posts as announcements
  (`GET /api/feed/pinned`), the course's Continue, the next class, a reward and a certificate,
  autoplay with its holds, Pause, the indicators with the spectrum bar, previous and next, and the
  swipe. Kit lint, typecheck and its 11 tests pass; app lint, the sibling typecheck and its 71
  tests pass; admin's sibling typecheck and 291 tests pass. Seen in the running app at 1440x900,
  1280x800, 1100x800, 390x844, 375x812 and 360x780 (announcements, the next class and the
  certificate through a page-only stand-in for their data); not reviewed. Where it differs is
  §13.8.
- **The climb rollout (§12, 2026-11-26):** the first build (§11) is approved on screen, so the
  look goes to every remaining screen in five batches (A profile family, B feed family, C Learn
  family, D first-run and bare routes, E dialogs, menus and Settings). Each batch is checked on
  screen before the next starts.
  **Batch A (§12.1) built 2026-11-26** in onli-app only (no kit change, no `generate`): the
  profile family and the shell rule that the orbs and the desk are the feed's alone. App lint, the
  sibling typecheck and its 30 tests pass; seen in the running app at 1440, 1280, 1100 and 390;
  not reviewed. Where it differs from §12.1 is §12.7.
  **Batch B (§12.2) built 2026-11-26** in onli-app only (no kit change, no `generate`): the feed
  family, the dock's current place read from the route, and `PageHeader` / `PinnedBand` as §12.0
  (every screen that has them). App lint, the sibling typecheck and its 33 tests pass; kit and
  admin checks unchanged and green; seen in the running app at 1440, 1280, 1100 and 390; not
  reviewed. Where it differs from §12.2 is §12.8.
  **Batch C (§12.3) built 2026-11-26** in onli-app only (no kit change, no `generate`): the Learn
  hub, the class and bonus-video pages, the video player's controls, class and resource rows, and
  the dock marking Profile on Progress, Settings and your own followers lists. App lint, the
  sibling typecheck and its 37 tests pass; kit and admin checks unchanged and green; seen in the
  running app at 1440, 1280, 1100 and 390 (no recording or bonus video exists in the dev data, so
  the player was seen on a post's video only); not reviewed. Where it differs from §12.3 is §12.9.
  **Batch D (§12.4) built 2026-11-26** in onli-app with a small kit change (`SpectrumLine` takes an
  `angle`; `Skyline` and the skyline art deleted with their last user; no token change, so no
  `generate` diff and no `-c` needed): sign-in, onboarding, not found, unsubscribe and the veil's
  error. Kit lint, typecheck, its 11 tests and a second `generate` with no diff pass; app lint,
  the sibling typecheck and its 37 tests pass; admin's sibling typecheck and 291 tests pass. Seen
  at 1440, 1024 and 500 (sign-in, headless, no session) and 1440 and 390 (onboarding, not found,
  in the running app); not reviewed. Where it differs from §12.4 is §12.10.
  **Batch E (§12.5) built 2026-11-26** in onli-app with one kit change (`ConfirmButton` is a pill;
  no token changed, so no `generate` diff and no `-c` needed): the compose and edit-post sheet,
  menus, dialogs, the channel picker, the suggestion list, the croppers' and photo viewer's
  controls, the emoji picker's search, the phone menu, Settings, and the crash screen as
  `SparkNotice`. Kit lint, typecheck, its 11 tests and a second `generate` with no diff pass; app
  lint, the sibling typecheck and its 37 tests pass; admin's sibling typecheck and 291 tests pass.
  Seen at 1440, 1100 and 390 (compose, Settings, menus) in the running app; not reviewed. Where
  it differs from §12.5 is §12.11.
- **The climb (§11, 2026-11-26): the look he and his colleagues picked** out of five clean-slate
  mock-ups (`brand-mockups/five/`, Design 5). First build is the calibration surface only: the
  shell chrome, Home and the batch page. It supersedes §8 and §10 where they disagree (their
  page-scroll mechanics stay). **Built 2026-11-26** (kit and onli-app): kit lint, typecheck and
  its 11 tests pass and a second `generate` leaves no diff; app lint, the sibling typecheck and
  its 27 tests pass; admin's sibling typecheck and 291 tests pass, untouched. Not reviewed, not
  seen on screen; Expo needs a restart with `-c` (the preset changed). Where the build differs
  from §11, and the data it found missing, is §11.10. **Round 2 (2026-11-26, §11.11):** the
  channel page's head as Home's, Top / New on Home (with `GET /api/feed/new` in onli-server),
  the dock as drawn, and the page and dock animations; checked in the running app.

**Visual source of truth:** `/Users/himanshumishra/Developer/onli/brand-mockups/index.html`
(open the file directly, no server). Its CSS holds the exact sizes, spacing and colours of
every mocked screen. Where this spec and the mock-up disagree, this spec wins, because the
spec was written after the code was read.

**Brand source:** `/Users/himanshumishra/Developer/onli/Branding/` (guideline PDF in
`drive-download-…-003`, logos and patterns in `Brand Assets/`, fonts in the `Fonts` folders of
parts `-001` and `-002`).

## 0. Ground rules

- Work only on the `branding` branch of each repo. Never `git add`, `git commit`, `git mv`,
  `git rm`, `git stash` or switch branches. Leave everything unstaged.
- Never start a server of any kind (Expo, Vite, API, a static file server).
- Do not edit `onli-server`, `onli-creators`, or anything outside the three repos, except
  reading. `brand-mockups/` and `Branding/` are read-only references.
- Each repo's `CLAUDE.md` rules apply: minimal comments, `docs/` updated in the same change,
  no assumptions. When something here is ambiguous or turns out wrong against the code, stop
  and report it instead of guessing.
- Code principles checked in review: no breaking change left unapplied to a consumer, no
  over-engineering, no redundant code or props, no duplication, no patchwork (fix causes,
  never mask), comment policy (no narration, no history, no comment left wrong).
- Never use the "·" or "•" character as a separator in product UI.
- Scratch files go in your own folder under the session scratchpad, never in a repo.
- Product wording does not change in this work. Screens keep today's strings.

## 1. Decisions already made by Himanshu

1. All-caps is allowed only for short tags, eyebrows and product names (1 to 3 words), set in
   Bleur Neue. Every other label, button and caption stays sentence case.
2. Visuals now, wording later.
3. Font files live in the private repos (`onli-app`, `onli-admin`). `onli-ui` is public and
   must never contain a font file. The kit only names families and weights.
4. Rank and badge colours stay on today's game ladder (grey, green, blue, gold, and the six
   rank hues). Only their greys are re-tuned to the new neutral (section 3.1).

## 2. The design language

- **Ground and frame.** Club White ground, white cards with a hairline border, black for text
  and for the frame (desktop top bar, phone tab bar, selected navigation rows).
- **Blue means action or "yours".** Club Blue is for things you can press and for your own
  state (your like, your vote, unread counts). Nothing decorative is blue except brand art.
- **Round for people and topics, square for everything else.** Avatars, face stacks and
  topic or skill chips are round. Buttons, cards, inputs, tags, menus, images, tiles and bars
  have square corners. A loading ring is a circle by construction and stays one. There are
  no shadows anywhere; a floating layer (menu, popover, dialog) is separated by a 1px black
  border.
- **Type.** Nib Pro speaks: screen titles, member and course names, numerals. Garet explains:
  everything read or pressed. Bleur Neue names: tags and eyebrows, always caps, 1 to 3 words.

## 3. Task 1: foundation (`onli-ui`, plus wiring in both consumers)

Goal: after this task the whole product renders in the new colours, fonts and square
geometry through tokens and kit components, and all three repos pass lint and typecheck.
Screen-level redesign is Tasks 2 and 3.

### 3.1 Colour tokens (`onli-ui/src/tokens/colors.ts`)

Replace the primitives with exactly these scales (add or drop a step only if a token below
needs it):

```
blue:   50 #F0F5FE, 100 #E0EBFD, 400 #5890F0, 600 #005BEA, 700 #0050CF, 800 #0044B0, 900 #003D9E
grey:   100 #F2F2F3, 200 #EBEBED, 300 #DFDFE3, 400 #C4C4CA, 500 #9A9AA2, 600 #85858D, 700 #66666E, 800 #45454B
red:    100 #FCE9E7, 600 #D92B20, 700 #B3231A
green:  500 #3B7D62, 700 #1A4F40                   (gamification only)
steel:  500 #4A7CB5, 600 #2F6098, 700 #264E7C      (gamification only)
violet: 500 #7A56B5                                 (gamification only)
bronze: 500 #B4763C                                 (gamification only)
amber:  600 #B87B23, 800 #6F4712                   (gamification only)
        (green 600 and amber 100, 300, 500 and 700 went with the app's gold certificate emblem,
        their only reader, on 2026-11-30, §20)
```

`sand`, `ink` (the primitive scale), `clay` and the unused green steps are deleted.

Greys inside the gamification art follow the new neutral, keeping the old steps between
frame, soft and deep; every other gamification colour stays byte-identical:
- `art.ts` `LOCKED_PALETTE`: `bg` `line-strong`, `soft` `#B6B6BC`, `deep` `grey[600]`.
- `rank-art.ts` beginner rung: `soft` `#ACACB4`, `deep` `grey[800]`.

Semantic tokens (names kept unless listed as removed):

| Token | Value |
|---|---|
| `paper` | grey 100 |
| `surface` | `#FFFFFF` |
| `surface-sunken` | grey 200 |
| `surface-hover` / `surface-press` | `rgba(0, 0, 0, 0.05)` / `rgba(0, 0, 0, 0.1)` (unchanged) |
| `surface-solid-hover` / `-press` | `#F2F2F2` / `#E6E6E6` (unchanged) |
| `surface-sunken-hover` / `-press` | grey 300 / grey 400 |
| `ink` | `#000000` |
| `ink-secondary` / `ink-muted` / `ink-faint` | grey 800 / grey 700 / grey 500 |
| `ink-inverse` | `#FFFFFF` |
| `line` / `line-strong` | grey 300 / grey 400 |
| `line-input` | `#000000` |
| `focus` | blue 600 |
| `brand` / `brand-strong` / `brand-deep` | blue 600 / 700 / 800 |
| `brand-subtle` / `brand-faint` | blue 100 / blue 50 |
| `on-brand` | `#FFFFFF` |
| `heat-1` … `heat-4` | blue 400, blue 600, blue 900, `#000000` |
| `danger` / `danger-strong` / `danger-subtle` | red 600 / 700 / 100 |
| `like` | blue 600 |
| `success` | `#1A7F37` |
| `rarity-common-bg` / `-line` | grey 600 / grey 700 |
| `rarity-*-ink` (all four) | `#FFFFFF` |
| `rarity-uncommon/rare/legendary-bg/-line` | unchanged hexes |
| `rank-beginner` | grey 700 |
| other `rank-*` | unchanged hexes |
| `overlay` | `rgba(0, 0, 0, 0.5)` |

Removed: `accent`, `accent-strong`, `accent-subtle`. Nothing replaces them one for one; each
use is re-decided (3.6 and Task 2).

Contrast facts to keep true (re-check if a value changes): white on `brand` 5.7:1,
`ink-muted` on `paper` 5.1:1 and on `surface-sunken` 4.8:1, `heat-1` on white 3.1:1, white on
`rarity-common-bg` 3.7:1, `danger` on white 4.9:1.

### 3.2 Typography tokens (`src/tokens/typography.ts`)

```
fontFamilies:
  display        "NibPro_400Regular"      screen titles, big numerals
  display-bold   "NibPro_600SemiBold"     member and course names, small serif headings
  body           "Garet_400Regular"
  body-md        "Garet_500Medium"        UI labels
  body-bold      "Garet_700Bold"          buttons
  tag            "BleurNeue_700Bold"      tags and eyebrows, always with `uppercase`

fontWeights: display 400, display-bold 600, body 400, body-md 500, body-bold 700, tag 700

webFontFamilies (new, replaces webFontFamily):
  display, display-bold -> "Nib Pro"    body, body-md, body-bold -> "Garet"    tag -> "Bleur Neue"

fontSizes [size, line]:
  2xs [11, 14]   xs [13, 20]   sm [14, 21]   base [16, 26]   lg [18, 26]
  xl [20, 28]    2xl [24, 30]  3xl [32, 40]  4xl [40, 44]    5xl [48, 54]
```

`webFontFamily` and `webFontHref` are deleted (no Google Fonts any more). Web fallbacks in the
generated CSS: `"Nib Pro", Georgia, serif`; `"Garet", ui-sans-serif, system-ui, sans-serif`;
`"Bleur Neue", "Garet", sans-serif`.

### 3.3 Shape tokens (`src/tokens/shape.ts`)

- `radii` is deleted. The Tailwind 3 preset sets `theme.borderRadius` (root, not `extend`) to
  `{ none: "0px", full: "9999px" }`. `theme.css` (Tailwind 4) emits `--radius-*: initial;` and
  no radius variables, so only `rounded-none` and `rounded-full` exist in every consumer.
- `shadows` is deleted, and so is `boxShadow` from the preset and `--shadow-*` from `theme.css`.
- `layout` is unchanged.

### 3.4 Generator (`scripts/generate.ts`) and package

- `fonts-web.css`: one `--font-<name>` per family token using `webFontFamilies` and the
  fallbacks above, plus the weight rules (`.font-display { font-weight: 400 }` and so on for
  all six). Its header comment says the consumer must declare the three `@font-face` families
  itself (names `Nib Pro`, `Garet`, `Bleur Neue`).
- `base.css`: scrollbar thumb square (no `border-radius`), colours from the new tokens.
- `wordmark.css`, `src/wordmark.ts` and their generator block are deleted (replaced by 3.6
  `Wordmark` and `@onli/ui/logo`). Remove the `./css/wordmark.css` export; add `./logo`.
- `src/tokens/dist`: export `webFontFamilies` in place of `webFontFamily`/`webFontHref`; drop
  `radii`, `shadows`, `wordmarkSizes`.
- `src/fonts.ts` and the `fonts` export are deleted. Remove `@expo-google-fonts/geist` from
  `peerDependencies`, `peerDependenciesMeta` and `devDependencies` (update `bun.lock` with
  `bun install`).
- Run `bun run generate` and keep the generated files in the working tree.

### 3.5 Logo (`src/logo.ts`, export `@onli/ui/logo`)

Framework-free, like `badge-art.ts`. Source artwork:
`Branding/Brand Assets/Logos/SVG/Artboard 1.svg` (two paths: the wordmark and the spark).

- `logoSvg(tone)` returns one SVG string, and `logoDataUri(tone)` the same artwork as a
  `data:image/svg+xml` URI for a web `<img>` (the admin and the panel kit use it, so neither
  injects markup). Tones are a subset of the guideline's five approved variants, added only as
  they are used: `ink` (all black) and `ink-spark` (black, blue spark) in this task; `on-ink`
  (white, blue spark) arrives with the black top bar in Task 2. Colours come from `semantic`.
- The viewBox is the artwork's tight bounding box, computed from the path data (the source
  artboard has built-in padding). Export the aspect ratio beside it.
- No `<defs>`, no gradients, no ids (same rule as badge and rank art).

### 3.6 Native components (`src/native/`)

Every component: no `rounded-*` except where stated, no shadow, classes are whole literals.

**Icon.** Default `strokeWidth` 1.75. Pass `strokeLinecap="square"` and
`strokeLinejoin="miter"` to the glyph so every lucide icon is drawn with square ends.

**Text.** Variants:

| Variant | Font | Size | Tracking |
|---|---|---|---|
| `title` | `font-display` | `text-2xl` | none |
| `heading` | `font-display-bold` | `text-xl` | none |
| `subheading` | `font-body-md` | `text-base` | none |
| `body` | `font-body` | `text-base` | none |
| `body-sm` | `font-body` | `text-sm` | none |
| `label` | `font-body-md` | `text-sm` | none |
| `caption` | `font-body` | `text-xs` | none |

Tones: remove `accent`. Extend `SIZES` and `SIZE_OVERRIDE` with `2xs`, `4xl`, `5xl`. New
variants (`display`, `name`) arrive in Task 2 with their first use, not here.

**Button.** Square. Label is `font-body-bold`. Sizes: `sm` `min-h-9 px-3.5`, label `text-sm`;
`md` `min-h-11 px-5`, label `text-base`; `lg` `min-h-[52px] px-7`, label `text-base`.
Variants: `primary` (BRAND_FILL, on-brand), `secondary` (`bg-surface border border-ink`, hover
and press through `surface-solid-hover`/`-press`), `ghost` (WASH, brand label), `danger`
(DANGER_FILL, danger label). Press dip, loading and progress behaviour unchanged.

**IconButton.** Square `h-10 w-10`. Variants unchanged in meaning.

**Card.** `border border-line bg-surface`, square. Pressable behaviour unchanged.

**Tag** (replaces `Pill`; delete `Pill`). A square label in Bleur Neue caps:
`font-tag uppercase tracking-[0.06em]`, never selectable.
- Sizes: `sm` `min-h-[18px] px-1.5`, text `2xs`; `md` `min-h-6 px-2`, text `xs`.
- Tones: `brand` (bg-brand, white), `ink` (bg-ink, white), `outline` (transparent, 1px
  `line-strong` border, `ink-secondary` text), and the four rarity tones unchanged in colour.
- Optional `icon` as today, in the label's colour, 10px at `sm`, 12px at `md`.

**CountBadge.** Square, `bg-brand`, white `font-body-bold` digits at `2xs`, min 17px.

**Chip.** Stays round (topics are round). Unselected: `bg-surface` with a 1px `line-strong`
border, label `font-display text-base text-ink`. Selected: `bg-brand`, white label, check
glyph as today. Height 32px (`min-h-8 px-3.5`).

**IconTile** (replaces `IconCircle`; delete `IconCircle`). A square holder for a glyph, same
`size` and `iconSize` props. Tones: `outline` (default: 1px `line-strong` border, `ink-muted`
glyph), `ink` (black fill, white glyph), `danger` (`danger-subtle` fill, danger glyph),
`overlay` (scrim fill, white glyph). Further tones are added in Task 2 only when a screen
needs one.

**Input.** Square, `border border-line-input bg-surface px-4 py-3.5 font-body text-base`,
`focus:border-focus`. Label: `label` variant, default tone.

**SectionLabel.** Becomes the brand eyebrow: `font-tag uppercase text-xs leading-4
tracking-[0.14em] text-brand`, still a level-2 heading for assistive tech. Its text must be 1
to 3 words; a longer section name must use a `Text` heading instead (checked per call site
in 3.8).

**Segmented.** Square track (`bg-surface-sunken p-1`). The moving indicator is a black square
(`semantic.ink`, no radius, no shadow); the active label is `inverse`. The count uses
`Tag tone="brand"`.

**ListRow, Divider, Spinner, Avatar, BadgeMedal, RankInsignia, SvgImage.** No API change.
Remove any radius. `Avatar` stays round; its placeholder uses the new tokens.

**Skeleton.** Square.

**Stat.** Value: `font-display text-3xl`. Left-aligned by default (`items-start`).

**EmptyState.** Uses `IconTile` (64, `outline`). Title `heading`.

**ConfirmButton.** Square; colours unchanged in meaning.

**FormError.** Remove radius; check it reads no removed token.

**Wordmark.** Renders `logoSvg` through `SvgXml`. Props: `size` `sm` 24 / `md` 28 (the
logo's height in px; width from the aspect ratio), `tone` as in 3.5 (default `ink`).
The accessibility label "Onli" sits on a wrapping `View`, never on the SVG.

`recipes.ts` keeps its four recipes; only the colours behind them change.

### 3.7 Panel kit (`src/panel/`, `src/css/panel.css`)

Not redesigned in this work. Make it consistent with the new tokens and nothing more: remove
every `rounded-*` except `rounded-full` on avatars and round dots, replace each `shadow-*`
with a 1px `border-ink` where the element floats (menus, popovers, modals, drawers, toasts),
replace the three `accent` classes with the nearest surviving token, and replace the typed
"Onli." wordmark markup with an `<img>` of `logoDataUri("ink-spark")`. `bun run typecheck`
covers it.

### 3.8 Wiring `onli-app` (compile and fonts only)

- **Font files.** Copy into `onli-app/public/fonts/`: `NibPro-Regular.ttf`,
  `NibPro-SemiBold.ttf` (from `Fonts/Heading Font/Pro`), `Garet-Variable.ttf` (from
  `Fonts/Logo & Element fonts/Garet-Variable-Regular.ttf`), `BleurNeue-Bold.ttf` (from
  `bleur-neue-font/bleurneue-bold.ttf`). Do not use the Nib Pro variable file: Chrome did not
  vary its weight reliably.
- **Native.** A map from the six family names to those files for `useFonts` (Garet's one file
  under its three names). Known and accepted for now: on iOS and Android all three Garet
  families render at the file's default weight until static Garet files arrive.
- **Web.** Garet is a variable font, and expo-font's web loader cannot set a weight, so on the
  web the six families are declared by hand as `@font-face` rules in `public/index.html`
  (`src: url("/fonts/…")`, `font-display: block`), with a single `font-weight` on each Garet
  face (400, 500, 700): a single value pins the variable font to that weight whatever weight
  the element asks for. The web build must not also register these families through
  expo-font (a second, unweighted face of the same name would win). Preload the four files.
- Remove `@expo-google-fonts/geist` from `package.json` (`bun install`).
- **Call sites.** Update every use of a changed kit API so `bun run typecheck` and
  `bun run lint` pass: `Pill` to `Tag` (role labels: Mentor `brand`, Team `ink`; "Current"
  `brand`; every other status `outline`), `IconCircle` to `IconTile` (`brand` and
  `brand-faint` to `outline`, `accent` to `ink`), `Text tone="accent"`,
  `tokens.semantic.accent`, `tokens.radii`, `tokens.shadows` (a floating layer gets a 1px
  `border-ink` instead), `fonts`, `Wordmark` props, and any `SectionLabel` whose text is
  longer than three words.
- `src/components/like-button.tsx` sizes its count from Geist's digit width. Garet's tabular
  digit is 0.700 em at every weight (measured from the supplied file with `tnum` on): set
  both `TAB_EM` values to 0.7 and correct the comment.
- Do not restyle screens in this task beyond what the list above forces.

### 3.9 Wiring `onli-admin` (build and fonts only)

- Copy the same four files into `onli-admin/public/fonts/`. Declare `Nib Pro` (400, 600),
  `Garet` (`font-weight: 50 950`) and `Bleur Neue` (700) as `@font-face` in `src/index.css`.
  Remove the Google Fonts tags from `index.html`.
- Remove the `wordmark.css` import. Replace the two typed wordmarks (`routes/__root.tsx`,
  `routes/-components/sign-in.tsx`) with an `<img>` of `logoDataUri("ink-spark")` from
  `@onli/ui/logo` (`alt="Onli"`, height 24).
- Nothing else. The admin restyle is Task 3.

### 3.10 Docs

- `onli-ui/docs/TOKENS.md`, `docs/COMPONENTS.md`, `CLAUDE.md`, `README.md`: rewrite every
  section this task makes wrong (visual language, colours, type, shape, consuming, fonts,
  components). State the public-repo font rule.
- `onli-app/docs/ARCHITECTURE.md` and `onli-admin/docs/ARCHITECTURE.md`: font loading, logo.
- This file lives at `onli-ui/docs/BRANDING.md`; add a status line per task as it lands.

### 3.11 Acceptance checks for Task 1 (the reviewer re-runs these)

1. `bun run generate && bun run lint && bun run typecheck` pass in `onli-ui`; a second
   `bun run generate` leaves no diff.
2. `bun run lint` passes in `onli-app` and `onli-admin`, and `bun run test` in `onli-admin`.
   Both consumers' `tsc` reads the installed copy of the kit (`node_modules/@onli/ui`, the
   kit's `main`), so `bun run typecheck` cannot pass there until the kit's `branding` is
   pushed and the consumers are pinned to it. Until then each consumer is typechecked against
   the sibling checkout through a scratch tsconfig that maps `@onli/ui` to `../onli-ui/src`,
   and that run must be clean.
3. In `onli-ui/src` (generated files included): no match for `Geist`, `\bsand\b`, `\bclay\b`,
   `wordmarkSizes`, `wordmark.css`, `shadow-card`, `shadow-pop`, `rounded-sm`, `rounded-md`,
   `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `IconCircle`, `\bPill\b` outside
   `src/panel` (the panel kit keeps its own `Pill`, which onli-creators imports), and no use
   of a removed `accent` token (a `*-accent*` class, `semantic.accent*`, or `tone="accent"`).
4. No font file exists anywhere under `onli-ui`.
5. `onli-app/src` and `onli-admin/src` have no import of a deleted kit export.
6. Every hex in `onli-ui/src/tokens/colors.ts` matches 3.1; gamification hexes other than the
   greys are unchanged from `main`.

## 4. Task 2: `onli-app`

Three hand-overs, each reviewed before the next: 2a sweep and shell, 2b the five mocked
screens, 2c every other screen. Section 0 applies throughout. Kit additions are made in
`onli-ui` with their first use and documented in `docs/COMPONENTS.md` / `docs/TOKENS.md`.
The mock-up's class names are given so the exact numbers can be read from its CSS.

### 4.1 Task 2a: sweep and shell

**Kit additions (each is used in this task):**
- Logo tone `on-ink` (white wordmark, blue spark).
- `IconButton` variant `on-ink` for black bars: white glyph, hover and press as a white wash
  (`bg-ink-inverse/10` and `/20`), since the black wash is invisible on black.
- `Tag` tone `inverse` (white box, black text) for black surfaces.
- `IconTile` tone `brand` (blue fill, white glyph).
- `CornerPixel`: the 8px blue square outside a block's top-right corner (`absolute -right-2
  -top-2 h-2 w-2 bg-brand`, hidden from assistive tech). The parent is `relative` and must not
  clip. At most one per screen.
- `spectrum` in `src/tokens/colors.ts`: the five stops `#F8D72F 0%, #E9472D 28%, #F3A4D3 54%,
  #9DB4F8 76%, #005BEA 100%`. Progress moments only (streak, rank, certificate), never behind
  text.
- `ProgressBar`: a 6px square track with a fill. Props: `value` (0 to 1), `tone` `spectrum` |
  `brand`, `inverse` (track `bg-ink-inverse/15` for black surfaces; default `bg-surface-sunken`),
  and the accessibility label. It owns the `progressbar` role and value. The spectrum fill
  spans the fill's own width, so it always ends in Club Blue. Check `react-native`'s `ViewStyle`
  in the installed version for `experimental_backgroundImage` / `backgroundImage` before
  choosing how to draw the gradient; it must work on web and be valid on native. Do not use
  SVG `<defs>` gradients with fixed ids.

**Sweep (whole of `onli-app/src`):**
1. Delete every dead class: `rounded-sm`, `-md`, `-lg`, `-xl`, `-2xl`, `-3xl`, `shadow-pop`,
   `shadow-card`.
2. Every `rounded-full`, `borderRadius` style and radius constant is judged against the rule in
   section 2. Round stays for: avatars and their rings, face stacks, a dot that stands for a
   person, topic and skill chips, native-shaped controls you do not draw yourself, and loading
   rings. Everything else becomes square: buttons, icon buttons, menus, badges, bars and
   their fills, tab indicators, the floating button, search fields, play and overlay tiles,
   thumbnails, slider thumbs, tracks.
3. `bg-brand-deep` used as a dark panel becomes `bg-ink`. It stays only as the pressed state
   of a blue control.
4. Text and glyphs on a black surface use the inverse tones. Check contrast of every pairing
   you create: body text 4.5:1, glyphs and boundaries 3:1.
5. Do not change behaviour, copy, routes or data. Do not restyle the content of screens that
   belong to 2b or 2c beyond what these four rules force.

**Shell:**
- **TopNav** (mock `.top`, `.tabs`, `.act`): a black bar, 64px. Logo `on-ink`. The two world
  tabs lose their icons and pill: label only (`label` variant), white at 62% when idle, white
  when active, with a 3px blue bar on the bar's bottom edge under the active label. The tabs
  fill the bar's height so the blue bar sits on its edge. "Write" stays the primary `sm`
  button. Search and the bell use the `on-ink` icon button; the bell's count is the kit
  `CountBadge`. The account avatar keeps its blue ring on the profile route.
- **Sidebar and the phone drawer** (mock `.side`, `.row`): rows 44px tall, `label` text at
  15px is not in the scale, so use `text-sm` with the row's existing density. The active row,
  whether a main row or a channel, is a black block with white label and glyph. Idle rows
  use the wash. "Soon" rows stay muted with their outline tag.
- **Phone tab bar** (mock `.tabbar`): docked, full width, square, opaque black, no blur and
  no border. Five icon cells as today. Idle glyph white at 55%, active white. The moving
  indicator becomes a 24px by 3px blue bar that slides along the bar's top edge above the
  active cell. The bottom safe-area inset is padding inside the bar. Keep the measuring and
  sliding mechanics and their guards exactly (they fixed a real feedback loop on Android
  Chrome); change geometry and colour only. `useTabBarInset` must keep meaning "the height
  the bar takes from the bottom of the screen", so everything that clears the bar still does.
  The bar stays hidden wherever it is hidden today.
- **Floating "Write" button** (mock `.fab`): a square blue block, 48px tall, `font-body-bold`
  label, with the `CornerPixel`. Same position rules as today.
- **Right rail** (mock `.rail`, `.prog`, `.lrow`):
  - "Your progress" is one black card (not a `Card`): streak, month grid and rank, divided by
    hairlines at `ink-inverse/15`.
  - Streak: the day count alone as a large serif numeral (`font-display text-5xl`, white),
    "day streak" beside it (`label`), the rest-days tag in `inverse`, the caption below at
    white 62%. With no live streak, the existing "Start a streak" line replaces the numeral.
  - Month grid on black: empty day `bg-ink-inverse/15`, then white at 35%, 60%, 80% and 100%
    for the four levels. Weekday letters white at 50%.
  - Rank: insignia, rank name in `font-display-bold text-lg`, the distance caption, a chevron,
    and a `ProgressBar tone="spectrum" inverse`.
  - `StreakStatus`, `ActivityGraph` and `RankProgress` are also used on the Progress screen,
    on a white card. Give each one `inverse` prop for the black card; without it they keep a
    light treatment (black text, the blue heat ramp, the spectrum bar on a sunken track).
    The Progress screen must still read correctly.
  - "Keep learning": rows with an `ink` tile and the course title in `font-display-bold`.
  - "Rewards": a `brand` tile.
- **PageHeader:** title `text-2xl`, and `text-3xl` from `lg`. Keep its height contract and
  hairline.
- **Popovers and menus** (account menu, Activity panel, action menus): square, 1px black
  border, no leftover inner border.

**Acceptance for 2a:**
1. Kit: `bun run generate && bun run lint && bun run typecheck` pass; second generate, no diff.
2. App: `bun run lint` passes; the sibling typecheck (3.11 check 2) is clean.
3. `onli-app/src` has no `rounded-(sm|md|lg|xl|2xl|3xl)`, no `shadow-(card|pop)`, and no
   `bg-brand-deep` outside a pressed state.
4. The report lists every `rounded-full`, `borderRadius` and radius constant that remains,
   with the reason it is round.
5. `onli-admin` still passes lint, sibling typecheck and tests (the kit changed under it).

### 4.2 Task 2b: the five mocked screens

Copy, routes, data and behaviour do not change. Only what is listed here changes; anything
else on these screens keeps its structure and takes the tokens it already has.

**Kit additions (each used in this task):**
- `fontSizes` step `6xl` `[96, 96]` (the brand's desktop Display). Used only by the desktop
  sign-in headline.
- `Text` variants `display` (`font-display`, `text-5xl`, tracking `-0.96px`) and `name`
  (`font-display-bold`, `text-lg`). `ListRow name` keeps working as it does.
- `Wordmark` size `lg` (40px).
- `IconTile` tone `brand-outline` (1px blue border, blue glyph).
- `SpectrumLine`: a view filled with the spectrum, sized by `className`. `ProgressBar`
  composes it for its spectrum fill, so the gradient is written once.
- `src/brand-art.ts`, exported as `@onli/ui/brand-art`: `skylineSvg(color)` and
  `gridSvg(color)` with their aspect ratios, from `Branding/Brand Assets/Elements &
  Patterns/SVG/Artboard 7.svg` (pixel skyline, one path) and `Artboard 1.svg` (curved grid, one
  path). No `<defs>`, no ids. A native `BrandArt` component draws one at a given width through
  `SvgXml`, hidden from assistive tech.
- Raster art lives in the app, not the kit: `onli-app/assets/brand/spark-3d.png` and
  `trophy-3d.png`, resized with `sips` from `Elements & Patterns/PNG/Artboard 3@300x.png` and
  `Artboard 9@300x.png` to at most 900px and 400px on the long side. Decorative: hidden from
  assistive tech.

**1. Sign-in** (`src/app/sign-in.tsx`; mock `.si`, `.msi`)
- From `lg`: two flat halves filling the window, no floating card and no backdrop. Left 52%
  is black: logo `on-ink` at `lg`, the curved grid in white at about 17% opacity behind
  everything, the 3D spark top right, the headline in `display` raised to `text-6xl` with
  tracking `-1.92px`, the subline in `inverse-muted`, and the pixel skyline in Club Blue along
  the panel's bottom edge. Right half is `bg-paper` with the form in a 400px column: the
  kicker in `label` brand, the title at `text-5xl` in `font-display`, body, field, an `lg`
  full-width primary button, the fine print, and the footer row above a hairline.
- Below `lg`: a black block on top (logo, `display` headline, a smaller spark, the blue
  skyline on its bottom edge) and the form below on paper. No overlapping sheet.
- Both steps (email, then code) share the layout. Messages and focus behaviour unchanged.
- Delete what this leaves unused: `sign-in-art.tsx`, `welcome-backdrop.tsx`,
  `assets/illustrations/` and anything only they used. Update `docs/SIGN-IN-2026-09-14.md`.

**2. Feed and post card** (`post-card.tsx`, `composer-card.tsx`, `feed-list.tsx`,
`author-rank.tsx`, `like-button.tsx`, `poll-card.tsx`, `link-preview-card.tsx`,
`embedded-post.tsx`, `post-attachments.tsx`; mock `.post`, `.composer`, `.poll`, `.link`)
- Author name: `name`. The rank name beside it stays plain text (`caption` size,
  `font-body-md`, `secondary`). Role labels are the existing tags.
- Body, meta line and action row keep their structure. A liked heart and its count are
  blue (the `like` token already is).
- Poll after voting: each choice is a row with its label and the percentage in
  `font-display-bold`, over a 6px square bar on a sunken track. Other choices fill black;
  your choice fills blue, with a check and a blue label. Before voting: square outlined
  buttons. Captions unchanged.
- Link preview: a flat hairline box with square images. In the large variant the domain
  moves off the image to a caption line above the title; no chip over the picture.
- Below `md`, post cards in feed-like lists (home, channel, tag, search and profile posts) run
  edge to edge: no side border, no side gutter, 8px between cards. The composer card keeps
  its gutter. From `md` up nothing changes.

**3. Post and comments** (`post/[id].tsx`, `comment-bar.tsx`, `comment-input.tsx`; mock `.cmt`,
`.reply`, `.cbox`, `.dock`)
- "Comments" is a `title`. Comment author names are `font-display-bold` at `base`.
- A reply hangs off a 2px black rule on its left (`border-l-2 border-ink`), at today's indent,
  replacing the pale border.
- The send control is the square primary icon button, on desktop and in the phone's docked bar.

**4. Batch page** (`batch/[slug]/index.tsx`, `continue-card.tsx`, `course-content.tsx`,
`class-row.tsx`, `resource-list.tsx`, `batch-aside.tsx`, `certificate-summary.tsx`; mock `.hero`,
`.sect`, `.cls`, `.cert`, `.blk`)
- Header: the course (product title) becomes the `PageHeader` title and the batch name its
  `tag` (a brand tag). A batch name longer than three words is the subtitle instead, as plain
  text. The mock's oversized title is not built: every screen keeps one header.
- Continue card: black, with the `CornerPixel`. Caption in `inverse-muted`, the class title in
  `font-display` at `text-2xl` (`text-3xl` from `lg`), facts in `inverse-muted`, and a primary
  button with a filled Play glyph. No image.
- "Course content" is a `title`. Each section is its own white card, 8px apart, led by its
  position as a two-digit serif numeral (`font-display text-2xl`, muted; black on the current
  section), then the section name in `font-display-bold text-lg`, the "Current" tag and the
  facts.
- Class rows lead with a 36px tile: a recording is `brand` with a filled Play glyph, a class
  with a join link `brand-outline`, a scheduled class `outline`, a cancelled class `outline`
  with its title struck through and muted beside the "Cancelled" tag.
- Aside, from `xl`: the certificate card opens with a 150px black band holding the 3D trophy
  and a 4px `SpectrumLine` on its bottom edge, then the existing text and three buttons
  (primary, secondary, ghost). Mentor rows: avatar, the name in `font-display-bold`, the rank,
  the Mentor tag. The latest note shows its time as `[12:40]` in `font-display text-xl` brand.
- Below `xl`: Certificate and Your notes become two blocks (the first black, the second
  white with a hairline): title in `font-tag uppercase`, one small line, and a brand-blue
  `ArrowUpRight` glyph at the right. The Mentors row keeps its face stack.

**5. Profile** (`(profile)/profile.tsx`, `user/[idOrHandle]/index.tsx`, `profile-header.tsx`,
`profile-certificates.tsx`; mock `.pcard`, `.cover`, `.standing`, `.stats`)
- The header card is left-aligned and opens with a blue band (148px, 112px below `md`): the
  curved grid in white at about 34% opacity, the 3D spark at the right, and the skyline in the
  card's own white along the bottom edge, so the blue breaks into the card.
- The avatar (96px) overlaps the band by 52px with a 4px white ring. "Edit profile"
  (secondary) or the Follow button sits top right of the body.
- Name in `font-display` at `text-4xl` (`text-3xl` below `md`), the handle muted below, then
  the job title as `/ {job title}` in `label`, the bio, location and website, and the skills
  as the existing chips.
- The blue-tinted meta band becomes a plain row above a hairline: role tag, rank insignia and
  rank name in `font-display-bold`, the streak as a Flame glyph and text (no emoji), and for
  other members the joined fact. The three counts use `Stat` and sit at the right of that row
  from `md`, below it on phones.
- The cards below keep their content. Standing uses the spectrum bar it already has.

**Acceptance for 2b:** the five checks of 4.1, plus: no file, asset or export left unused by
this task; `spark-3d.png` under 400 KB and `trophy-3d.png` under 150 KB; every doc that
describes these screens updated.

### 4.3 Task 2c: every other screen

There is no mock-up for these screens. They are brought to the same language as the ones
that have one: section 2, the shell of 4.1 and the patterns of 4.2 are the reference. Copy,
routes, data and behaviour do not change.

**Rules for every screen in this task:**
1. Type. A screen's title is the `PageHeader`. A heading inside a page is `title` (a page
   section) or `heading` (a card or list group). A person's or a course's name is `name`.
   A large numeral is `font-display`. Everything read or pressed stays Garet. A
   `SectionLabel` is one to three words; a status or kind label is a `Tag`.
2. Colour. Blue only on what can be pressed and on the member's own state. One primary
   button per view; the next is `secondary`, the rest `ghost`; a destructive action is
   `danger`. A selected item in a set is a black block with white text, as the sidebar and
   `Segmented` are. A hero or stage panel is black with inverse tones.
3. Shape. Section 2's rule. A dialog, sheet, menu or popover is square with a 1px `border-ink`
   and no second inner edge; the scrim is the `overlay` token.
4. No new art is drawn. Decoration comes only from what the kit and the app already hold:
   `BrandArt`, `Skyline`, the two 3D images, `CornerPixel` (at most one per screen) and the
   spectrum (progress moments only).
5. Nothing off-palette is left in a screen's own code: no leftover green or amber-era hex,
   tint or comment. Gamification art (badge medals, rank insignia, channel glyphs, the
   certificate emblem) is out of scope and stays as it is.

**Screens and what each needs beyond the rules:**
- **Onboarding** (`app/onboarding.tsx`, `onboarding-art.tsx`, `welcome-backdrop.tsx`): its art
  panel takes the sign-in hero's treatment (black, the grid, the 3D spark, the blue skyline)
  in place of the old drawings and the circuit backdrop. Steps, fields, validation and the
  celebration at the end stay. Delete `onboarding-art.tsx`, `welcome-backdrop.tsx` and
  `art-shapes.ts` if nothing uses them afterwards.
- **Celebration** (`celebration.tsx`): a progress moment. Its dots take the five spectrum
  colours in order; the ring stays black. The like burst stays blue and black, so the two
  no longer look alike.
- **Learn landing** (`(learn)/learn.tsx`): each course card's title is `name`; a card with no
  cover is a black block with the grid behind a white glyph.
- **Class and lesson pages** (`class/[id].tsx`, `resource/[id].tsx`, `lesson-page.tsx`,
  `lesson-player.tsx`, `class-nav.tsx`, `up-next.tsx`, `homework.tsx`, `notes.tsx`): the stage
  is black; the next and previous controls and the notes panel follow rules 1 to 3; a note's
  time is written `[12:40]` in `font-display` brand wherever a note shows one.
- **Notes** (`(learn)/notes.tsx`), **Progress** and **Rewards**: rules only. On Rewards a
  reward that is ready to use carries a `brand` tag; the other states stay `outline`.
- **Search**, **Activity** (screen, popover, rows, filters), **channels directory**,
  **channel and tag pages**, **follows, likes, reposts and votes lists**: rules only. A
  member row's name is `name` at `base`.
- **Settings** (all five screens): rules only. Fields use the kit `Input`.
- **Compose and edit** (`compose.tsx`, `edit-post/[id].tsx`, `post-editor.tsx`,
  `poll-editor.tsx`, `channel-select.tsx`, `picker-modal.tsx`, the suggestion list and the
  emoji panel): rules only. The Publish control is the one primary button.
- **Dialogs and overlays** (`dialog.tsx`, `removal-dialog.tsx`, `modal-screen.tsx`,
  `file-rejected-dialog.tsx`, the sign-out and leave guards, `photo-viewer.tsx`,
  `image-cropper.tsx`, `avatar-cropper.tsx`): rule 3.
- **Video player** (`video-player.tsx`, `video-slider.tsx`, `video-poster.tsx`,
  `playback-video.tsx`, `post-video.tsx`): chrome only. Controls are square; the played part
  of the scrubber is `brand`; the big play control is a blue square with a white filled
  glyph.
- **States** (`list-error.tsx`, `post-gone.tsx`, `screen-loading.tsx`, `+not-found.tsx`, the
  root error and connection screens, `push-banner.tsx`, every `EmptyState`): rules only.
- **Public pages** (`c/[number].tsx`, `unsubscribe.tsx`, a visitor's view of a profile): the
  logo is `ink-spark` on a light ground.

**Icons and install metadata:**
- Web: `public/favicon.ico` (16, 32 and 48px in one file, written by a small script, no new
  dependency), `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, all from
  `/Users/himanshumishra/Developer/onli/logo-exports/star-icon/`. Delete `favicon.svg` and
  its `<link>`: the approved icon is a raster. `manifest.webmanifest` background and theme
  colours become `#F2F2F3`.
- Native: `assets/images/icon.png` from the 1024px export, and the splash background in
  `app.json` becomes `#F2F2F3`. The Android adaptive icon layers and `badge-96.png` are left
  for later and listed in your report.

**Acceptance for 2c:** the five checks of 4.1, plus:
1. Nothing imports a deleted file; no asset or component is left without a user.
2. In `onli-app/src`, a search for the old brand in code and comments finds nothing: `green`
   and `amber` as colours, `Geist`, `cream`, `terracotta`, and `pill` used for something that
   is now square.
3. The report lists, screen by screen, what changed, and every place a rule above could not
   be applied as written.
4. `onli-app/docs/` describes the app as it now is.

## 5. Task 3: `onli-admin`

The panel is a dense working tool behind staff sign-in. It takes the same language (section
2) without decoration: no brand art, no corner pixel, no spectrum. Copy, routes, data and
behaviour do not change. Its kit is `src/lib/ui.tsx`; screens are built from it, so most of
this task is done there once.

**Sweep (`onli-admin/src`):**
1. Delete every dead radius class. `rounded-full` stays only on avatars, round dots and the
   loading ring.
2. Every `shadow-*` goes. A floating layer (modal, drawer, menu, popover, toast, upload tray)
   takes a 1px `border-ink`; nothing else gets a border in exchange.
3. Every `accent` class is re-decided: a highlight becomes `ink`, a tint becomes
   `surface-sunken` or an outline. List each one in the report.

**The kit (`src/lib/ui.tsx`):**
- **Buttons.** As the app kit: `primary` blue, `secondary` white with a 1px black border,
  `ghost`, `danger`; square; label `font-body-bold`. The panel's `xs` size stays.
- **`Pill` becomes `Tag`** (rename, every call site): a square label in `font-tag uppercase
  tracking-[0.06em]`, sized as the app kit's `sm` and `md`. Keep the tones the panel uses
  today and map their colours: neutral to `outline`, brand to `brand`, plus `ink`, and the
  status tones on their subtle fills with their own text colour (`danger` on `danger-subtle`,
  `success` in `success` on white with an outline). A label longer than three words is not a
  tag: it becomes plain `label` text in the same tone.
- **Tables.** The header row is black with white `font-body-md` labels, as the guideline's
  own tables are. Rows are divided by hairlines, hover with the wash, and have no rounded
  ends. Numerals in numeric columns are tabular.
- **Fields.** 1px `line-input` (black) border, `focus` blue, label in `font-body-md`. Square at
  first; since 2026-11-30 12px corners, a search box a pill (§21).
  Checkboxes are square, blue when checked. The switch is a square track, `ink-muted` when
  off and `brand` when on, with a white knob.
- **Modal and Drawer.** Square, 1px `border-ink`, over the `overlay` scrim. Titles in
  `font-display-bold`.
- **Notes and empty states.** Square. A note's tone is its left edge and its text colour on a
  `surface-sunken` or `danger-subtle` ground.
- **Section labels** take the eyebrow style (`font-tag uppercase`, blue, 13px, tracking
  `0.14em`) when they are one to three words, and are a serif heading otherwise.

**The shell (`src/routes/__root.tsx`, `src/lib/nav.ts`):**
- Sidebar: paper ground, the logo block as it is, rows with the wash, and the active row a
  black block with white label and glyph. Group labels are eyebrows.
- Page header: the title in `font-display` at `text-2xl`, the subtitle in Garet, a hairline
  below. Its height still matches the sidebar's logo block so the two hairlines read as one.

**Screens:**
- **Sign-in:** a centred column on paper: the logo, a serif title, the fields, one primary
  button. Nothing else.
- **Dashboard:** every tile's figure in `font-display`. Charts (`src/lib/charts.tsx`) take
  their series colours from tokens in this order: `brand`, `ink`, `ink-faint`; a shaded band
  is `brand-subtle`; axis and legend text is Garet at `text-xs`; bars are square.
- **Everything else** (users, access list, products, batches, orders, moderation, channels,
  tags, badges, levels, rewards, resources, config, blacklist): no screen-specific design.
  They change through the kit. Fix only what the sweep and the kit leave inconsistent, and
  say what you fixed.

**Not in this task:** the kit's `src/panel/` and `onli-creators`. The admin `Logo` stays in
`src/lib/logo.tsx` (Vitest reads the installed kit).

**Acceptance for Task 3:**
1. `bun run lint`, the sibling typecheck and `bun run test` pass in `onli-admin`. Tests that
   asserted an old class or the old name are updated to the new truth, never deleted.
2. `onli-admin/src` has no `rounded-(sm|md|lg|xl|2xl|3xl)` but the fields' `rounded-md` (§21), no `shadow-`, no `accent` class,
   no `\bPill\b`, and no `Geist`, `green`, `amber` or `pill` left in a comment that is now
   wrong.
3. The kit and the app are untouched, or any change there is listed with its reason, and
   their checks still pass.
4. `onli-admin/docs/ARCHITECTURE.md` describes the panel as it now is.

## 7. Direction 2: calibration on the shell and the feed

The founder rejected Direction 1 on screen (Status, top of this file). He is keeping the
brand, not going back to the old look. Direction 2 keeps everything Direction 1 got right
(the logo, the three fonts' loading, the token plumbing, the brand art, the spectrum) and
changes four things: size, colour balance, shape and capitals.

It is built on ONE surface first: the kit, the shell and the feed with its post card. Nothing
else is restyled until he accepts that surface in his running app. Where this section
contradicts sections 2 to 5, this section wins.

### 7.1 Principles
- **Product-sized.** Body text 15px, navigation and labels 14px, captions 12px. Rows, bars
  and controls are compact. X and LinkedIn are the reference for density.
- **Blue leads.** Club Blue is the colour of the chrome and of selection: the desktop top bar
  is blue, a selected item is blue on a pale blue tint, primary buttons and links are blue.
  Black is text. No black bars, black active rows, black tiles or black cards in the chrome.
- **Friendly.** Rounded corners return (controls 8px, cards 12px, panels 16px, chips and tags
  fully round). Menus, popovers and dialogs float on a soft shadow, with no black border.
- **Sentence case everywhere.** Bleur Neue is not used in the product at all: not on section
  labels, not on tags. It stays in the logo artwork only.
- **Serif for titles, sans for people.** Nib Pro is for page titles, large numerals and the
  brand moments (sign-in, a course title on its hero). Member names, card headings and
  everything in a list are Garet.

### 7.2 Tokens
- `fontSizes`: `2xs` [11, 14], `xs` [12, 16], `sm` [14, 20], `base` [15, 22], `lg` [17, 24],
  `xl` [20, 26], `2xl` [24, 30], `3xl` [32, 38], `4xl` [40, 44], `5xl` [48, 54], `6xl` [96, 96].
- `radii` returns: `sm` 6, `md` 8, `lg` 12, `xl` 16, plus `none` and `full`. The preset and
  `theme.css` emit exactly these (still replacing Tailwind's default scale).
- `shadows` returns with two entries: `card` `0 1px 2px rgba(0, 0, 0, 0.06)` (the segmented
  indicator) and `pop` `0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06)`
  (anything that floats).
- Colours: `line-input` becomes grey 600 (`#85858D`, 3.7:1 on white). New `on-brand-muted` =
  `rgba(255, 255, 255, 0.85)` (4.6:1 on Club Blue), the only secondary text colour allowed on
  blue. Everything else in 3.1 stands.
- `fontFamilies.tag` and its weight and web family stay for now (the batch blocks still use
  them); they are removed in the roll-out.

### 7.3 Kit components
- **Weight.** In the supplied Garet file 500 draws as a semibold and 700 as a heavy bold. 500
  (`font-body-md`) carries all emphasis; 700 (`font-body-bold`) is for button labels only.
- **Text.** `title` `font-display text-2xl`. `heading` `font-body-md text-lg`. `subheading`
  `font-body-md text-base`, which is also what a member's or a course's name uses (there is no
  `name` variant). `body` `text-base`.
  `body-sm` `text-sm`. `label` `font-body-md text-sm`. `caption` `text-xs`. `display`
  unchanged. Add the tone `on-brand-muted`.
- **Button.** `rounded-md`. Sizes: `sm` `min-h-8 px-3`, label `text-sm`; `md` `min-h-9 px-4`,
  label `text-sm`; `lg` `min-h-11 px-6`, label `text-base`. Variants: `primary`; `secondary`
  (`bg-surface border border-line-strong`, black label); `ghost`; `danger`; and `on-brand`
  (white fill, blue label, for a blue surface).
- **IconButton.** Round (`rounded-full`), `h-9 w-9`. The `on-ink` variant is renamed
  `on-brand` (white glyph, white wash).
- **Card.** `rounded-lg border border-line bg-surface`.
- **Input.** `rounded-md`, `border-line-input`, `px-3 py-2.5`, `text-base`.
- **Tag.** Sentence case, `font-body-md text-xs`, `rounded-full px-2 py-0.5`. Tones: `brand`
  (blue fill, white text), `ink` (black fill, white text), `subtle` (`brand-subtle` fill,
  `brand-strong` text), `neutral` (`surface-sunken` fill, `ink-secondary` text; the default,
  replacing `outline`), `inverse`, and the four rarity tones. One size. *Amended 2026-12-12:* a
  `sm` size (`px-1.5 py-px`, `text-2xs`) for a quoted post's byline; `md` is the default above.
- **CountBadge.** Round, blue.
- **Chip.** Label `font-body-md text-sm`. Selected is blue (`bg-brand`, white), not black.
- **IconTile.** `rounded-md`. Tones: `neutral` (default: `surface-sunken` fill, `ink-secondary`
  glyph), `brand` (`brand-subtle` fill, blue glyph), `solid` (blue fill, white glyph),
  `danger`, `overlay`. `outline`, `ink` and `brand-outline` are removed.
- **Segmented.** Track `rounded-md bg-surface-sunken`; the indicator is white with `shadows.card`
  and a 6px radius; the active label is black.
- **SectionLabel.** Sentence case: `font-body-md text-xs`, `ink-muted`. Still a level-2 heading.
- **ProgressBar**, **Skeleton**: fully round ends; `rounded-sm` for the skeleton.
- **CornerPixel** is deleted with its uses.
- **Icon.** Back to round caps and joins (drop the two stroke props). Stroke width 1.75.

### 7.4 Shell
- **TopNav.** 56px, `bg-brand`. Logo tone `on-brand` (all white, a new tone; `on-ink` is
  removed if nothing uses it). Tabs: `label` at `text-base`, `on-brand-muted` when idle, white
  when active with a 3px white bar on the bar's bottom edge; white wash on hover. "Write" is
  the `on-brand` button, `sm`. Search and bell are `on-brand` icon buttons. The account
  avatar's ring on the profile route is white.
- **Sidebar and phone drawer.** Rows 36px, `rounded-md`, `text-sm`. The active row, main or
  channel, is `bg-brand-subtle` with a `brand-strong` label in `font-body-md` and a blue
  glyph. Idle rows take the wash.
- **Phone tab bar.** White (`bg-surface`) with a hairline on its top edge, 56px above the safe
  area. Active glyph blue, idle `ink-muted`. The sliding 24px by 3px blue mark stays on the top
  edge. All measuring and sliding mechanics stay exactly as they are.
- **Floating "Write".** A blue pill (`rounded-full`), 48px tall, label `text-base` bold, with
  `shadows.pop`. No corner pixel.
- **Right rail.** Three white cards. "Your progress" is a `Card` again: the streak row with a
  `brand` tile and a filled flame, the month grid on the blue heat ramp, and the rank row
  with the spectrum bar, divided by `Divider`. The `inverse` props on `StreakStatus`,
  `ActivityGraph`, `RankProgress` and `ProgressBar` are removed with their last use. "Keep
  learning" rows carry a `brand` tile and the title in Garet; "Rewards" a `solid` tile.
- **PageHeader.** `HEADER_HEIGHT` `{ base: 65, lg: 73 }`. Title `text-xl`, `text-2xl` from `lg`.
- **Menus and popovers.** `rounded-lg`, `shadow-pop`, a hairline `border-line`, no black edge.

### 7.5 Feed and post card
- Card `rounded-lg` from `md`; below `md` posts stay edge to edge with no radius. Padding 16px.
- Author name: `subheading` (Garet 500, 15px). The rank name beside it: `caption`, `font-body-md`, blue.
  Mentor is a `brand` tag, Team an `ink` tag; Pinned and other statuses `neutral`.
- Meta line `caption`. Body `body`. Action row `label` in `ink-secondary`; liked stays blue.
- Media and link previews `rounded-lg`. Composer card `rounded-lg`.
- Poll results: bars fully round, 6px; your choice blue with its label and percentage in blue;
  other choices `line-strong`. Labels and percentages are regular; your choice and a closed
  poll's winner are 500. Before voting: `secondary` buttons.

### 7.6 Out of scope until he accepts this surface
Every other screen keeps its Direction 1 code and will look half-converted through the new
tokens (black panels, caps blocks, serif names). That is expected. The post page is the one
exception: bring its comment list in line with 7.5 so a whole thread can be judged.

### 7.7 Acceptance
1. The 4.1 checks 1, 2 and 5 pass (kit, app, admin).
2. No `font-tag`, `uppercase`, `CornerPixel`, `bg-ink`, `border-ink` or `on-ink` remains in the
   kit's `src/native`, or in the app's shell, feed and post-page files. List what remains
   elsewhere for the roll-out.
3. Report the final height of the top bar, a sidebar row, the page header, a post card's
   header row, and the tab bar, in px.

### 7.8 Direction 2.1: corrections from measurement (2026-11-25)

The founder still found the surface too big and too harsh, and asked for it to be measured
against well-made community products. Two root causes came out of that, both measurable.

**What was measured (desktop, in the browser):**

| Product | Body text | Names | Meta | Controls |
|---|---|---|---|---|
| Bluesky | 15px / 20px, Inter 400 | 600 | 13px / 17px | 13 to 15px, 500 to 600 |
| Threads | 15px / 21px, system 400 | 600 | 13px / 18px, 12px | 15px, 600 |
| Circle | 16px / 24px, Inter 400 | 600 | 14px / 20px, 500 | 14px, 500 |
| Skool | 16px / 24px, Roboto 400 | 500 | 14px / 21px | 14 to 16px, 500 |

None of them sets text in pure black: Circle uses `#191B1F`, Skool `#202124`.

**Garet against Inter (measured from the supplied file with CoreText, per 1000 units):**
- Width: Garet's `n` advances 656; Inter's about 590. Garet is roughly 11% wider, so Garet at
  14px occupies what Inter does at about 15.5px.
- Stem of `l` by weight axis: 400 is 84, 440 about 100, 470 is 107, 500 is 114, 600 is 133,
  700 is 152, 800 is 192. Inter's stems are about 80 (400), 90 (500), 104 (600), 118 (700).
  So Garet 500 is as heavy as Inter 700, and Garet 700 is heavier than Inter 900. The
  guideline's "500 for UI, 700 for buttons" is far too heavy on a screen. The axis is smooth,
  so the fix is to choose the right points on it.

**Corrections:**
1. **Weights are chosen by stem, not by name.** Three Garet weights:
   - `body` 400 (stem 84): everything read.
   - `body-md` 440 (stem about 100, Inter's medium): labels, navigation, tags, tabs.
   - `body-bold` 480 (stem about 110, Inter's semibold): names, headings, button labels.
   The family names carry the true axis value (`Garet_440Medium`, `Garet_480SemiBold`), and the
   `fontWeights`, the app's `@font-face` rules and the admin's weight rules follow. Nothing in
   the product is set heavier than 480.
2. **Type scale, one step down:** `2xs` [11, 14], `xs` [12, 16], `sm` [13, 18], `base` [14, 20],
   `lg` [16, 22], `xl` [18, 24], `2xl` [22, 28], `3xl` [28, 34], `4xl` [36, 40], `5xl` [48, 54],
   `6xl` [96, 96]. A post's body, a comment and a field are `base`. Navigation rows, button
   labels and tabs are `sm`. Meta lines, tags and captions are `xs`.
3. **Variants after 1 and 2:** `heading` `font-body-bold text-lg`; `subheading` `font-body-bold
   text-base` (names); `label` `font-body-md text-sm`; `body` `text-base`; `body-sm` `text-sm`;
   `caption` `text-xs`; `title` `font-display text-2xl`. Poll: labels and percentages `body`;
   your choice and a closed poll's winner `font-body-bold`.
4. **Softer ink and lines.** `ink` becomes `#111113` (the logo artwork keeps pure black through
   its own fills). `line` becomes `#E6E6EA` and `line-strong` `#D0D0D6`; `surface-sunken`
   `#EDEDF0`. Re-check every contrast figure in 3.1 and report it.
5. **Sizes that follow:** top bar 52px; sidebar rows 34px; buttons `sm` 28px, `md` 32px, `lg`
   40px with labels `sm`; icon buttons 32px; inputs `py-2`; the avatar in a post header 36px;
   post card padding stays 16px; the page header `{ base: 57, lg: 65 }` with the title at
   `text-xl` and `text-2xl` from `lg`.

Scope is unchanged from 7.6: the kit, the shell, the feed and the post page.

## 8. Direction 3: iteration 5 of the feed mock-ups (2026-11-25)

Himanshu saw Direction 2 and still rejected it as a theme swap, so the look was redone from the
guideline's own design rules (five mock-up iterations) and he chose **iteration 5**. This
section is the look that ships. It replaces Direction 2 (§7) wherever they disagree; §7.8's type
scale, weights and contrast duties stay. Scope of the first build: the kit, the shell and the
feed (desktop and phone), then he judges it in his running app before any other screen moves.

**Visual source of truth (open the files directly, no server):**
`/Users/himanshumishra/Developer/onli/brand-mockups/feed/it5.html` (desktop),
`it5-phone.html`, `base.css`, `assets/` and `index.html` (the rationale and the four earlier
iterations). Their CSS holds the spacing, colours and shapes. Where this section and the
mock-up disagree, this section wins.

**Sizes.** The mock-up sets text one step larger than the app should: its 15/22 body is §7.8's
`base` 14/20, its 14 chrome is `sm` 13/18, its 13 meta is `xs` 12/16, its 23 to 28 serif is
`2xl` 22/28 to `3xl` 28/34, its 42 serif hero headline is `4xl` 36/40. Spacing, hairlines and the
proportions of the artwork follow the mock-up. Garet weights are §7.8's 400, 440, 480.

### 8.1 The rules (each has a source in the guideline)
1. **Circle and square, nothing between.** Round (`rounded-full`): avatars, channel chips,
   rank and status tags, the composer, filter chips. Square (radius 0): buttons, cards and
   panels, inputs, icon tiles, media, polls, menus and dialogs. No rounded rectangle remains in
   the kit's `src/native` or in the files this task touches.
2. **One loud blue plane per screen.** Blue is a flat plane behind one moment (the course
   hero), a button, a selected underline, a like. Never chrome: the top bar is white.
3. **Progress climbs.** The six ranks are a staircase in the spectrum; the spectrum appears
   only on progress (rank staircase, rank bar, avatar rank square, certificate art).
4. **Pixels are ground.** Dither texture (squares, never dots or blur) sits behind artwork,
   never behind text. One offset square (`SatelliteSquare`) marks a corner of the one loud block.
5. **Serif speaks, sans explains.** Nib Pro only for the page title, the course headline, the
   rank name and the short-post lead. Everything a member reads or presses is Garet.
6. **No caps anywhere**, except inside the logo lockup artwork. No "·" or "•".

### 8.2 Tokens (kit)
- `radii`: only `none` (0) and `full`. Delete `sm`, `md`, `lg`, `xl` from the tokens, the
  preset and `theme.css`, and every use in the files this task touches. Uses elsewhere will draw
  square until their screens roll out; list them in the report.
- Colours: `paper` (page ground) `#F2F2F3`, `surface` `#FFFFFF`, `line` `#DCDCE1`,
  `line-strong` `#C8C8CE`; `ink` stays `#111113`. New `brand-subtle` stays the pale blue
  (`#E6EEFD`). Re-check every contrast figure in §3.1 and report it.
- New spectrum tokens `rank-1` to `rank-6`: `#F8D72F`, `#F08A3C`, `#E9472D`, `#F3A4D3`,
  `#9DB4F8`, `#005BEA`, in ladder order (Beginner to Master). They replace today's six rank hue
  tokens (his decision, 2026-11-25: rank colours move to the spectrum). Badge rarity colours do
  not change. These are FILLS only: rank names are always `ink`, never set in these colours.
- Shadows: `pop` stays, for anything that floats. No shadow on cards.

### 8.3 Kit components
- **Logo lockups.** Add `onli CLUB` and `onli COHORT` (black wordmark, blue box, outlined
  paths) to `@onli/ui/logo`, from `Branding/Brand Assets/Logos/SVG/Artboard 1 copy 5.svg`
  (CLUB) and `copy 8.svg` (COHORT). The desktop top bar shows CLUB on Community routes and
  COHORT on Learn. 26px high.
- **Button.** Square. `primary` blue; `secondary` white with a 1px ink border; `on-brand` white
  with ink label (used on the hero); sizes per §7.8 (28, 32, 40).
- **Card / panel.** Square, white, 1px `line`. **Input.** Square. **IconTile.** Square.
  **Menus, popovers, dialogs.** Square, hairline, `pop` shadow.
- **Tag.** Round pill, sentence case. Tones as §7.3 (`neutral`, `brand`, `ink` for Team,
  `subtle`). A **rank tag** is a neutral pill holding the staircase glyph (below) then the rank
  name. **Chip** (filter) round; selected is an `ink` fill with white label.
- **Avatar.** Round. New optional rank mark: an 11px square in the member's rank colour at the
  bottom-right corner, 2px white ring, offset 3px outside the circle. Used on the signed-in
  member's avatar in the top bar only in this build.
- **New `Staircase`.** Two sizes. (1) Glyph: six bars 3px wide, 1.5px gap, heights 5, 7.5, 10,
  12, 13.5, 15; the first n filled in their `rank-i` colour, the rest `#D4D4DA`. (2) Ladder:
  six blocks 38px wide, 7px gap, heights 26, 44, 64, 86, 110, 136 (150px tall box). Reached
  rungs solid in their rank colour. The current rung is outlined (1.5px ink) and filled from the
  bottom to the member's fraction of the way to the next rung. Future rungs are a 4px
  checker of their colour at 55% opacity (dither). A small blue star mark floats above the
  current rung; a 1px ink leader rises from the next rung to its name (12px, 440); the top
  rung's name sits at the box's top right in `ink-muted`. Accessible as one image whose label is
  the existing rank sentence ("Beginner, 65 XP to next level (Enthusiast)").
- **New `PixelGrid`.** The streak month: 7 columns of 10px squares, 4px gap, last 31 days;
  a day with activity is solid blue, any other `#E3E3E7`, today outlined 1.5px ink with 1.5px
  offset; unused cells in the last row empty. It replaces `ActivityGraph`'s `month` variant in
  the right rail only (its other variants and the progress page are untouched).
- **New `Dither`.** A deterministic texture drawn as SVG squares on an 8px cell (ordered 4x4
  Bayer matrix with a fixed-seed jitter), parameters: size, cell, colour, opacity and a density
  function (fade direction). No raster file, no randomness at render time. Reference output:
  `brand-mockups/feed/assets/dither-*.svg`.
- **New `SatelliteSquare`**: an 18px square in a given colour, positioned by the parent at a
  block's corner, half outside it. (`CornerPixel` was deleted in §7.3; this is a new, narrower
  component and is used once per screen.)
- Remove `ProgressBar`'s on-blue variants and anything else Direction 2 added that this
  section no longer uses; the rank bar keeps the spectrum, fully filled to the member's
  position, its fill running yellow to Club Blue (the gradient always ends in blue).

### 8.4 Shell
- **Desktop top bar.** White, 1px `line` bottom edge, 52px (§7.8). Left: the lockup. Centre:
  Community and Learn tabs, `label`, idle `ink-muted`, active `ink` with a 2px blue bar on the
  bar's bottom edge. Right: Search and Activity icon buttons (the Activity dot is a blue square),
  `Write` as a blue square `sm` button with the pen glyph, the account avatar (32px) with its
  rank mark.
- **Sidebar.** Rows 34px, `sm`. Selected row: white fill with an inset 1px `line`, label in
  `ink`; idle rows `ink-secondary` with a hairline-free hover wash. Section labels (Channels,
  Links) `xs`, `ink-muted`, sentence case. Channel rows lead with the channel's own glyph
  (`ChannelGlyph`, 20px in the nav glyphs' 18px slot, its initial when it has none; Himanshu,
  2026-11-25, in place of the first build's square bullet). Events and Members keep their glyphs
  and their "Soon" text.
- **Phone tab bar.** White, hairline top edge, same labels and glyphs as today (Home, Learn,
  Search, Activity, Profile). Active label and glyph blue. All measuring and sliding mechanics
  stay as they are.
- **Floating Write (phone).** A 52px blue square with the pen glyph and a `SatelliteSquare`
  at its top-right corner, `pop` shadow.

### 8.5 Feed
- **Page header.** Title in Nib Pro `3xl`; the subtitle ("Posts from your channels") `xs`
  `ink-muted`, right-aligned on the same line from `md`. Keep `MenuButton` on the phone.
- **`CourseHero`** (new, app-level, top of the feed list's header, above the composer).
  Uses the member's first course from `useMyCourses` and shows nothing for a member with none.
  - Plane: Club Blue, 232px tall from `md` (phone: 208px), the width of the feed column.
  - Left: a 7px white square bullet and "Keep learning" (`xs`, `on-brand-muted`); the course
    title in Nib Pro `4xl` white (phone `2xl`), at most 2 lines, 470px wide from `md`; then a
    `Continue` `on-brand` button (40px, with an arrow glyph) that opens the batch as the rail
    row does today. Show no sub-line unless the data already holds it (no "Week 2 of 4" unless
    `useMyCourses` returns it).
  - Right, from `md`: two static brand photos: a portrait (176x221 from the plane's top edge;
    the first build overhung it by 12px, dropped with the bands of Option A, since nothing may
    cross the page header's hairline) and a landscape (206x136, overhanging the bottom edge by
    about 16px, in front), a white 12x88 bar left of the portrait, an 8x112 spectrum strip left
    of the landscape, and the logo's gradient square (34px) over the portrait's bottom-right
    corner. Pale-blue `Dither` squares (`#3D86F2`, density rising to the right) sit behind them.
    No `SatelliteSquare`: the plane runs to both column dividers (Option A), where a corner square
    outside it would sit on a divider. The 3D spark at 46px after the
    headline's last word only if it can sit there without measuring text, otherwise leave it out.
  - Phone: the same recipe at 390 wide: headline 200px wide, a 96x128 portrait at the top right,
    a 112x74 landscape overlapping its bottom, the white bar and the gradient square scaled.
  - All imagery is decorative (empty alt). Photos and the spark are static files in
    `onli-app/assets/brand/`, copied from `brand-mockups/feed/assets/ph-glow.jpg`,
    `ph-camera.jpg` and `spark-3d.png` (the guideline's own photography). Never in `onli-ui`.
- **Composer.** A pill: 44px, white, 1px `line`, 28px avatar, the existing prompt, the image glyph.
  From `md` it sits in a white band (hairlines top and bottom, 12px and 24px of padding).
- **Post card.** A white band at every width (Option A, Himanshu, 2026-11-25): hairlines on the
  top and bottom only, edge to edge between the column dividers, 12px apart (phone: 8px), its
  text 24px in from `md` as the page title's. The feed column has no gutter from `md` and no
  width cap from `lg`; the rail's divider is drawn on the near side of the scrollbar, so the
  scrollbar never sits between a band and a divider. The post page is the same column of bands,
  and so is every other screen with the rail (Himanshu, 2026-11-25): Search, Activity, All
  channels, likes, reposts, votes, Followers / Following, Progress and the cards above both
  profiles' posts. On those a card stays a card on a phone and is a band from `md`, text 24px
  in, 12px apart: a list of people or notifications is one band per group with hairlines
  between its rows, a channel a band per row, Progress and the profile a band per section with
  its content unchanged; empty, error and loading states are bands too. Learn, Settings and the
  bell's Activity panel keep their cards. Header: avatar 40 (36 on phone), name `subheading`, rank tag (as today:
  shown from the same byline threshold), `Team` as an `ink` pill, then on the second line the
  channel as a round chip led by its glyph (`ChannelGlyph`, 14px; Himanshu, 2026-11-25, in place
  of the first build's blue square), the time, "Edited". Pinned shows as a pin
  glyph and "Pinned" in `brand-strong` on the first line. Media and video bleed edge to edge
  inside the card (no side padding, no radius, 3:2 for a single photo). Action row: heart,
  comment, repost counts left, share right, 36px tall, `xs`; liked is a filled blue heart.
- **Short-post lead.** A post with only text (no media, video, poll, link card or repost), no
  line break and at most 120 characters sets its whole body in Nib Pro `2xl` (22/28) with a blue
  "/" before it (8px gap), instead of Garet. Mentions and tags keep their colours. One constant
  holds the 120. This is the part most likely to be disliked; keep it removable in one place.
- **Poll.** Option row: 40px, square, 1px `line`, label left, percentage right (tabular). A fill
  from the left to the percentage: `brand-subtle` for ordinary options; the member's choice, or
  a closed poll's winner, is solid blue with a white label (its percentage stays `ink`). Before
  voting, the same 40px rows are pressable with no fill. Footer: vote count, "Final results"
  right-aligned in `brand-strong` 440. Existing strings stay.
- **Right rail (desktop, xl).** Order: Progress, Keep learning, Rewards. Progress is one white
  panel in two sections: (1) the rank name in Nib Pro `3xl` with the existing XP sentence at
  its right (muted, right-aligned, wrapping to two lines if needed) and the `Staircase` ladder
  beneath; (2) the streak: flame glyph, the existing streak strings, and the `PixelGrid` at the
  right. `StreakRepair` stays above the panel. "Keep learning" lists only the courses AFTER the
  one the hero shows, and disappears when there are none; the existing empty text appears only
  when the member has no course at all. Rewards: a square blue tile.

### 8.6 Not in this build (decided with Himanshu, 2026-11-25)
The "Up next" card with class dates (no data for it yet), the slash-line style for Team
announcements and its composer, the multi-photo collage post, per-course cover images, the phone
channel chip row (channels stay in the drawer), a hero that spans the feed and the rail (the
hero lives in the feed column), and every screen other than the feed and the post page. Those
screens keep their Direction 1 or 2 code and will look half-converted; the one exception since
is the layout of the other screens with the rail, whose cards became bands (§8.5, post card),
their contents untouched. Admin (Task 3) stays paused.

### 8.7 Acceptance
1. §4.1 checks 1, 2 and 5 pass in the kit and the app (admin is untouched, so run its checks
   only to confirm nothing regressed through the kit).
2. In the kit's `src/native` and in the shell, feed, post-card, poll, rank-progress,
   streak-card and right-rail files: no `rounded-sm|md|lg|xl`, no `bg-brand` top bar, no caps
   (`uppercase`, `font-tag`), no "·" or "•". List what remains elsewhere.
3. Report in px: top bar, a sidebar row, page header, hero height, a post card's header row,
   tab bar. Report the contrast of every colour pair introduced, including `on-brand-muted` on
   the hero and `brand-strong` on white.
4. Keyboard and screen reader: the hero button, the staircase image label, the poll rows and the
   rank tag read correctly; decorative art is hidden from assistive tech.
5. The kit gains no font and no photo; the app gains only the three files in 8.5.

Review: Fable. Implementer: Opus, one task. Himanshu then sees it in his running app (Expo
restarted with `-c`; compare its start time to the preset file's mtime first).

### 8.8 First build: where it differs from this section (2026-11-25)
- **Not built, data missing:** the staircase glyph in a byline's rank tag (a post's author
  carries only the rank's editable, non-unique name, no key, so the rung cannot be found; the
  tag is the neutral pill with the name until the server adds the key to `UserCard`); the
  action row's Share (no share action exists and none is specified); the 3D spark after the
  hero's headline (it cannot be placed without measuring text).
- **Hero geometry:** at the feed column's real width (668 to 728px) the mock-up's photos and a
  470px headline overlap, so from `md` the photos take the plane's right 302px and the headline
  the rest, 16px clear (318 to 378px; this title fits two lines down to 668px). The texture stops
  12px short of the words. The plane is edge to edge at every width and starts flush under the
  page header, with no `SatelliteSquare` (Option A: one outside the plane would sit on a
  divider). The two photos were resized for the app (528×700, 63 KB; 640×424,
  75 KB).
- **Staircase in the rail:** 263px does not fit the 300px rail with the mock-up's padding, so it
  scales whole to its width (238px, 90%); the top rung's name shows only while the current rung
  is one of the lowest three, so it never meets the next rung's name. The rail loses its left
  padding and edge line (the sidebar too), as the mock-up has none.
- **Rank colours:** `rank-1` … `rank-6` replace the six rank hue tokens; the insignia drawings
  keep their old hues from the primitives, byte for byte.
- **Lockup height:** 18px of artwork, which is the mock-up's 26px measured on the padded
  artboard (the kit sizes logos by their artwork).
- **Desktop bell:** the count is a 12px blue square, the number in its name only.
- **Poll:** the words of a solid blue row turn white wherever the blue runs under them,
  percentage included, since ink on Club Blue is 3.3:1; mine and the winner are Garet 480 (§7.8).
- **Kit API trimmed to its users:** `Dither` has no opacity, cell or seed props, `SatelliteSquare`
  no colour prop (always blue) but a size (18 on the hero, 12 on the floating Write).
- **Shell width and the feed column (2026-11-25, after three looks):** where the rail shows,
  the shell is sidebar + reading column + rail (1324px). Each column keeps its full-height
  divider (an attempt to match the mock-up by removing them let content run into the
  scrollbar). Option A, Himanshu's pick: the feed column's posts, composer and hero are bands
  that run from the sidebar's divider to the rail's, and from `md` so are the cards of every
  other screen with the rail (§8.5, post card); scroll gutters are kept on the right only,
  and the rail's divider is drawn on the near side of that gutter, so the scrollbar sits between
  it and the rail's panels and never between a band and a divider. The page header's hairline
  ends at that divider. Learn and Settings keep 1384px. The hero's texture width is clamped at 0
  for the web's first render, when the window reads 0 wide.
- **Not in §8 but forced:** `useRankStep` finds the member's rung by key in `/api/ranks`; a
  ladder longer than six rungs draws no staircase or rank square past the sixth. The app has no
  test runner, so the lead rule and the month's day mapping have no committed tests.

## 9. The hero carousel (2026-11-25, awaiting his approval of the look)

**Superseded by §11.6 (2026-11-26), then by §13.3 and §13.8 (2026-11-26):** the highlights were
chips for a day; the carousel is back as §13.3's banner card under Home's composer, rebuilt from
the climb's mock-ups, with announcements added. The windows and strings below still hold where
§13.8 does not say otherwise; the plane, strip and art described here do not.

Himanshu wants the feed's hero to rotate through what is happening for the member, instead of
only "Keep learning". Decided: **automatic only**: every slide comes from data the app already
has, with no server change and no admin-authored slides. Mock-up (open the files directly):
`brand-mockups/feed/carousel.html` (live: autoplay, pause, arrows; add `?s=2&still=1` for a
still), `carousel-phone.html`, and `shots/car1..4.png`, `shots/carp-sheet.png`. It replaces
`CourseHero` (`onli-app/src/components/course-hero.tsx`) in the feed list's header. Where this
section and the mock-up disagree, this section wins.

### 9.1 Slides
Each exists only when its data does. No slide at all renders nothing, as today. One slide shows
no controls.

| Slide | Shown when | Plane | Button |
|---|---|---|---|
| Course | the member has a course; the first of `useMyCourses` | Club Blue (today's hero, unchanged) | Continue, to the batch as today |
| Next class | `useBatch` of the member's first two courses (`useQueries`, no retry): the earliest `ClassDto` with status `scheduled`, `startsAt` set, `startsAt` no earlier than now minus 2 h and no later than now plus 14 days | black | "Join class" (opens `joinUrl`) when `joinUrl` exists and now is within 15 min before the start to 2 h after; otherwise "View class" (`classHref`) |
| Reward ready | `useMyRewards`: state `issued` and `expiresAt` null or future; the soonest-expiring (null last) | white, hairline | "View reward", to `/rewards` |
| Certificate | a `BatchDetail.certificate` issued within the last 14 days (first such batch) | white, hairline | "View certificate", to where the batch page opens it |

**Order.** The next class first if it starts within 48 hours; otherwise Course, Next class,
Reward ready, Certificate. The selection and order are one pure function in a framework-free
file, with the 6 s interval, the 15 min, 2 h, 14 day and 48 h windows as named constants.

**Content.**
- Next class: kicker "Next class", the class title (Nib Pro `4xl`, 2 lines), a bracketed date
  in Nib Pro `2xl` in the light blue `#8FB4F8` with the time beside it (13px, white 78%), IST via
  the app's existing date helpers. Art: pale-blue `Dither` (opacity .55) at the right, the 3D
  spark (210px) over it, the blue pixel skyline from `@onli/ui/brand-art` along the bottom right
  (340 by 112). No `SatelliteSquare` (§8.5, Option A).
- Reward ready: kicker "Reward ready" ("2 rewards ready" when several); the reward title
  (Nib Pro `4xl`, 2 lines); "Expires {date}" when `expiresAt` is set; the code in a dashed
  1px `ink-faint` box (no copy action) when `code` is set. Art: a 290px spectrum gradient plane
  flush right (the logo's gradient, as `GradientSquare` scaled) with the 3D spark (170px) over it.
- Certificate: kicker "Certificate", "Your certificate is ready". Art: the right 330px in
  `surface-sunken` with a `Dither` corner and a white card (236 by 166, 1px `line-strong`) holding
  the course title in Nib Pro `lg`, three hairlines and a 34px gradient square seal.
- White planes carry a 1px `line` border; the kicker is `ink-secondary`. Text blocks and the plane size are as the Course slide (§8.5).
- Phone: the same recipes at 390 wide per `carousel-phone.html`: text block 196px wide, the art
  scaled to the right 150px; the reward's code box is not shown on the phone.

**Not slides (decided):** announcements and pinned posts (the home feed carries no pinned
posts, so it would take a server change), events and deals as authored content (admin-managed
slides stay a later decision; Events is still "Soon").

### 9.2 Controls and behaviour
- **Strip** under the plane, 36px, 22px below it on desktop (the art overhangs the plane by
  16px). Left: progress bars, one per slide, hit area 34 by 20, a 3px line (`#CFCFD5`); the
  active one fills with `ink` over 6 s. Right: "n of N" (`xs`), previous and next (28px square
  buttons, 1px `line-strong`), pause or play. Phone: the bars and pause only; swiping changes slide.
- **Autoplay** 6000 ms. Paused while the pointer or keyboard focus is inside it, while a touch is
  down, and while the window or screen is not in view. No Pause control (removed 2026-12-14:
  each slide already holds long enough). Choosing a slide or using an arrow restarts the 6 s. Under reduced motion
  nothing autoplays and the active bar is solid.
- **Transition** a 450 ms crossfade on desktop; a horizontal swipe pager on touch. One
  implementation for web and native if it can; the implementer chooses and reports why.
- **Accessibility.** A region labelled "Highlights", role description "carousel"; each slide a
  group "n of N"; slides that are not showing are hidden from assistive tech and cannot take
  focus; every control has a label; nothing is announced while it rotates by itself, and the
  new slide is announced politely when the member moves it. Decorative art is hidden.
- **Strings (new, to confirm in the wording pass):** "Highlights", "Next class", "Reward ready",
  "Certificate", "Your certificate is ready", "Join class", "View class", "View reward", "View
  certificate", "Expires {date}", "Previous slide", "Next slide", "Slide n of N".

### 9.3 Scope, tests and acceptance
- No server, admin or new dependency. No copy-to-clipboard. `spark-3d.png` is copied from
  `brand-mockups/feed/assets/` into `onli-app/assets/brand/`.
- The slide selection, the join window, the expiry filter and the autoplay rules are pure
  functions with tests. `onli-app` has no test runner today: if Himanshu agrees, add the script
  `"test": "bun test"` (bun's own runner, no dependency, as in `onli-ui`) and test the pure
  files; the short-post lead rule and the streak month mapping from §8 move to pure files and
  get tests too. If he does not agree, keep them pure and say so.
- §8.7 checks 1, 2, 4 and 5 apply. Report the plane, strip and button heights, and the contrast
  of every new pair (white on black, `#8FB4F8` on black, `ink-secondary` on white).

### 9.4 Build: where it differs from this section (2026-11-25)
- **View certificate** opens the batch page (`/batch/<slug>`). No route opens a certificate: the
  batch page shows it in its side column from `xl` and opens it from its Certificate block below
  that, so on a phone it is one more tap.
- **The spark** is the app's own `assets/brand/spark-3d.png` (850×615, 372 KB, Task 2b), the same
  artwork as the mock-up's 1400×1012, 970 KB file, which was not copied over it.
- **Colours kept to tokens:** the class's time and the kicker on black are `inverse-muted` (white
  at 62%, 7.6:1), not 78% and 70%; the bars' line is `line-strong` (`#C8C8CE`), not `#CFCFD5`; the
  certificate's texture corner is `line-strong` at 80%. The date's `#8FB4F8` is a new token,
  `brand-on-ink` (blue-300), since no token carries blue words on black (`brand` is 3.3:1 there).
- **Offset square:** none on any slide. It first showed from `lg` only (the phone's floating
  Write carries one); with the bands of Option A the plane runs to both dividers, where a square
  outside it would sit on a divider.
- **Words** on a phone are 200px wide on every slide (the course slide's), not 196.
- **Expiry** reads as on the Rewards screen ("Expires 30 Nov 2026"); the class date is `[27 Nov]`.
- **Reduced motion** also hides pause and play, which would have nothing to do.
- **Not drawn:** the mock-up's second gradient square on the reward slide (not in this section).
- **Skyline:** the kit's `BrandArt` skyline already draws the mock-up's `sky`: 340px wide is
  340×113; the phone's 170×70 box shows the right of a 210px skyline, as the mock-up's `slice`.
  Nothing was added to the kit for it.
- **Transition:** a 450 ms crossfade on every platform, with a 40px sideways swipe on a phone that
  turns the slide; a pager would have to clip the course slide's photos, which overhang the plane.
- **Tests:** onli-app's `tsconfig.json` leaves `*.test.ts` out, since the app declares no bun types,
  so the tests are run by bun but not type-checked by `tsc`.

## 10. Club, feed, desk: the layout (2026-11-25)

Himanshu saw §8 and §9 running and said the build "is just taking the old design that we had
and pasting over the branding guideline": too much of the screen goes to chrome, "selected" is
drawn several ways, the tabs' track is barely visible. He also asked that the answer be Onli's
own and not a copy of other feeds. He approved the mock-ups below ("Yes, build it") for **Home
and a channel page**, together with whole-page scrolling, which is specified and built first:
`onli-app/docs/PAGE-SCROLL-2026-11-25.md`. This section starts only after that build passes
review.

**Visual source of truth (open the files, no server):**
`/Users/himanshumishra/Developer/onli/brand-mockups/layout/home.html`, `channel.html`,
`phone.html`, their `own.css` and `shots/`. Unlike the earlier mock-ups these are drawn at the
app's real sizes (body 14/20, labels 13/18, captions 12/16), so `own.css` values are literal.
Where this section and the mock-up disagree, this section wins.

### 10.1 The idea
1. **Club, feed, desk.** The three columns mean what the logo means ("the circle is the
   community; the square is what you make inside it"): the left column is the club (places
   and people), the middle is the feed, the right is the member's desk (what is theirs: the
   course to continue, their standing, their streak, their rewards).
2. **The blue square says where you are.** One 7px `brand` square marks the current place in
   the sidebar and in the phone tab bar. Every tab is an `ink` label over a 2px `brand` bar.
   No white tile, no grey track, no bordered row.
3. **The page speaks in serif behind a blue slash.** Home's composer is one Nib Pro line
   behind a `brand` "/", the same mark a short post's lead already has (§8.5).
4. **Slash and bracket bylines.** `Asha Iyer / Practitioner` and `[2h]`, the voice of the
   brand's ID card and standees, on one line.
5. **The blue plane lives on the desk.** `Highlights` leaves the top of the feed, so every
   club page carries the one blue plane and no post is pushed down.

Measured targets at 1440 by 900: the first post starts at most 140px down on Home (501 today)
and 136px on a channel (261 today); at 390 by 844 at most 212px on Home (373 today).

### 10.2 Shell (`lg` and up)
- **One shell on every route**: club 240, main, desk 344 (its panels 320 wide after a 24px
  gap). Where the desk shows (`xl` and up on a route with the rail, `hasRail`) main is 680 and
  the shell is 1264. Learn and Settings have no desk: their main area is the 1024 that main and
  the desk would take, and their screens keep the column they have today inside it. Nothing in
  the top bar or the sidebar moves between Community, Learn and Settings (today the shell is
  1324 or 1384 and the bar jumps 30px). Check that the batch page's side column still fits at
  1280 and 1440; if it does not, stop and report, do not redesign it.
- **Narrow desktops.** At 1280 and 1366 nothing scrolls sideways, the shell keeps at least
  16px clear on each side and the feed stays 680: the club and the desk give up width first
  (club down to 200, desk panels down to 280).
- **`lg` to `xl`** (no desk): the club and a 680 feed, centred as a pair; Home shows the desk
  as the tile row of §10.6.
- **Top bar**, 52px, across the shell's width: the lockup at the club column's left edge;
  Community and Learn centred on the bar, so they never move between Community, Learn and
  Settings (Himanshu, 2026-11-26: as before this section; the first build put them at the main
  column's left edge, 24px in); search, Activity, Write and the account ending at the desk's
  right edge.
- **Club (sidebar).** Rows 32px. The current row has no fill and no border: a 7px `brand`
  square in the gutter, 10px left of the row's glyph and centred on it, the label `ink` in
  `body-bold`, a nav glyph in `brand` (a channel's own glyph is not recoloured). Other rows
  keep today's tones and hover wash; "Soon" rows keep today's tones. Section labels as today.
- **Feed column.** Its left and right hairlines are the only dividers and run the page's
  height (PAGE-SCROLL §3.5). Bands as §8.5, 12px apart, the first 12px under the top bar.
- **Desk.** Fixed, 12px under the top bar. Order: `Highlights` card (§10.6), "Your progress"
  and its panel (§10.7), "Keep learning" and "Rewards" as today.

### 10.3 Kit (`onli-ui`), no new token
- **Underline tabs.** One piece draws a tab (label `label`, idle `ink-muted`, current `ink`,
  a 2px `brand` bar on the container's bottom edge inset to the label's padding, the hover
  wash) and one wraps a set of them as a `tablist` with `Segmented`'s API (`options`, `value`,
  `onChange`, `count`). `TopNav`'s Community and Learn use the single tab with their link
  role, so the bar is drawn in one place. `Segmented` stays for the screens not in this build
  (Search, Activity, Followers, the class page) and for the poll editor's duration, which is a
  choice and not a tab.
- **`Staircase`**: a low, wide ladder in place of today's (its only user is the desk): six
  rungs of equal width, 6px apart, heights 16, 27, 38, 49, 60, 72 in a 72px box with 26px above
  for labels. The drawing rules are today's: reached rungs solid in their rank colour, the
  current rung outlined 1.5px `ink` and filled from the bottom to the member's fraction, later
  rungs an 8px checker of their colour at 60%, the blue star above the current rung, the next
  rung's name over it on an 8px leader, the top rung's name at the right in `ink-muted` under
  today's rule for when it shows. The geometry stays in `src/progress-art.ts` with tests.
- **`PixelGrid`** takes its cell size: 8px squares 3px apart on the desk, 9px in the phone's
  tile.
- Docs: `docs/COMPONENTS.md`.

### 10.4 Home
- **No page header from `lg`**: the sidebar's current row says where the member is. The tab
  title stays "Feed", and the page keeps a heading for assistive tech.
- **Below `lg`** the header is 48px: the menu button and the Club lockup (`Lockup`), no title
  and no subtitle.
- **The composer line** (`lg` and up, Home only), a band 60px tall: the member's avatar (32),
  then a `brand` "/" and the existing prompt (`ComposerCard`'s `PROMPTS`, unchanged) in Nib Pro
  `xl` leading 26 in `ink-muted`, then the image glyph and a poll glyph in `ink-muted`. The
  whole band is one button that opens compose, as today.
- **Below `lg`** there is no composer line: the floating Write button is the way to compose.
- `Highlights` is no longer the list's header from `xl`; below `xl` the tile row of §10.6 is.

### 10.5 Channel page
- **From `md`**, one white band 56px tall replaces the page header, the `Segmented` row and
  the composer: the channel's glyph (20), its name in Nib Pro `2xl` on one line, its description
  in `xs` `ink-muted` on the same line, truncating; at the right Top and New as underline tabs
  whose bar sits on the band's bottom edge. No back arrow from `lg` (the sidebar shows the
  place and the browser's Back works); `md` to `lg` keeps one.
- **Below `md`**: today's `PageHeader back wrap`, then a 44px white band with the two
  underline tabs starting at the text's 16px. No composer pill.
- `ComposerCard` leaves the channel screen at every width: Write in the top bar and the
  floating button already open the composer on that channel.

### 10.6 `Highlights` at the desk's size
The slides, their order, the windows, autoplay and its pauses, the strings and the tests are
§9's; only the drawing changes. `PLANE_HEIGHT` and the 232px recipes go.
- **On the desk** (`xl` and up): one card 320 by 176 that turns through the slides. Kicker
  at 16, 14 (`xs`, a 6px square before it); title Nib Pro `2xl` leading 26, at most three lines,
  180 wide, from y 38; the action as an `sm` button at the bottom left, 14px in; art in the
  right 104px, full height. Beside the button: one 6px square per slide (the current one
  solid), each a button, then pause or play. No "n of N", no arrows, no strip under the card.
  - Course: Club Blue; the portrait photo fills the art column; a pixel edge (`Dither`) 26px
    wide left of the photo and never under words; the gradient square (24) over the photo's
    bottom-left corner; `Continue` `on-brand`.
  - Next class: the black plane; the bracketed date in `brand-on-ink` on the line under the
    kicker with the time beside it; the class title two lines; the spark over the skyline in
    the art column.
  - Reward ready: white with a hairline; the reward's title; "Expires {date}" in `xs`; the
    gradient plane in the art column with the spark over it; no code box at this size.
  - Certificate: white with a hairline; "Your certificate is ready"; the small certificate
    card in the art column.
- **Below `xl`** (phone, tablet, `lg` to `xl`), on Home only: a row of tiles 136px tall under
  the header, 12px above and below, 16px at the sides, 8px apart, scrolling sideways with no
  scrollbar and snapping to a tile. One tile 248 wide per slide, in §9's order, each the desk
  card's recipe with the title in Nib Pro `xl` leading 22 (150 wide), the art 72 wide and the
  action as words with an arrow instead of a button; nothing autoplays and there are no
  controls, the member swipes. Then two squares 136 by 136, white with a hairline, each opening
  Progress: the rank (its name in Nib Pro `xl`, the ladder at 60% without labels, the XP
  sentence in `2xs`) and the streak (the flame and today's streak title, the month's
  `PixelGrid`, the month's total). With no slide the row holds the two squares.

### 10.7 The progress panel on the desk
One white panel, two sections split by a hairline, 16px padding.
- Rank: the name in Nib Pro `2xl`; today's XP sentence at its right in `xs` `ink-muted`,
  right-aligned, on two lines if it must; the new `Staircase` under it.
- Streak: as today (flame, title, caption, rest days, the month's total) with the 8px
  `PixelGrid` at the right.
`StreakRepair` stays above the panel.

### 10.8 Post byline (`PostCard`, so every screen that shows a post)
- One line, avatar 32: the name (`subheading`, never wrapping); then the standing
  (`AuthorRank`'s rule for what shows is unchanged) as a slash and the word in `body-sm`: a
  rank is an `ink-faint` slash and the name in `ink-muted`; Team and Mentor are a `brand`
  slash and the word in `brand-deep` `body-bold`. The `Tag` pills leave the byline.
- At the right: "Pinned" as today when it applies; the channel chip (round, glyph and name,
  as today) only where the post is shown outside its own channel, so not on that channel's
  page; the time in brackets, tabular, `xs` `ink-muted` (`[6d]`, and `[6d, edited]` for an
  edited post, in place of the separate "Edited"); the menu button.
- Below `md` the chip is its glyph alone (its accessible name stays the channel's name). When
  the line runs out the standing truncates first, then the name.
- The accessible text of the byline is unchanged in meaning: name, standing, channel, the long
  time, "edited".
- Paddings from `own.css`: 14px above the byline, 10px to the words, the action row 36px.
  A poll's rows are 36px, 6px apart.

### 10.9 Phone tab bar
The sliding marker becomes a 7px `brand` square centred over the current tab, half above the
bar's hairline. Labels, glyphs, sliding and measuring are untouched.

### 10.10 Not in this build
Every other screen's header and its `Segmented`; the post page beyond the shared `PostCard`;
Learn, Settings and the batch page beyond the shell's width; Progress; any wording; the admin.

### 10.11 Rules and acceptance
The rules of PAGE-SCROLL §4 apply (no server, no git staging, no new dependency, `bunx`, docs
in the same change, **no kit token or preset change**: if one is needed, stop and report).
Checked by the implementer in the running app, then by the reviewer:
1. 1440 by 900: the first post's top is at most 140 on Home and 136 on a channel; report the x
   of every column edge and of the lockup on Home, a channel, Learn and Settings (the lockup
   and the tabs must not move between them).
2. 1280 by 800 and 1366 by 768: no sideways scroll, at least 16px clear each side, feed 680.
3. 1100 by 800: Home shows the tile row; the feed is 680 beside the club.
4. 390 by 844: the first post's top is at most 212 on Home; the byline is one line on every
   post in the dev data; the tile row scrolls sideways and the page does not.
5. In the files this build touches: no `uppercase`, no `font-tag`, no "·" or "•", no
   `rounded-sm|md|lg|xl`, no raw hex.
6. Keyboard and screen reader: Top and New are a tab list; the sidebar's current row carries
   `aria-current`; Home has a heading; the desk card's squares and pause are labelled; tab
   order is top bar, club, main, desk.
7. Kit `bun run lint`, `typecheck`, `test` (with the new ladder's geometry) and a second
   `generate` leaving no diff; app `bun run lint`, `bun run test`, sibling typecheck; admin
   sibling typecheck.
8. This section gains "10.12 Build: where it differs"; `onli-app/docs/ARCHITECTURE.md` (shell,
   widths) and `onli-ui/docs/COMPONENTS.md` are current.

### 10.12 Build: where it differs (2026-11-26)
Measured in the running app (the page scroller's scrollbar takes 11px, so a 1440 window lays
the page out in 1429 and the shell starts at 82.5, where the mock-ups, drawn without one, start
at 88). Since 2026-11-26 the page scrolls under the top bar from `lg` and every screen inside
itself below it (onli-app/docs/PAGE-SCROLL-2026-11-25.md §7), so the top bar, a screen's header,
the channel's band and the phone's tab bar never scroll and no scrollbar crosses them.
- **Widths in one place.** `SHELL` and `useShell()` in `onli-app/src/components/screen.tsx`
  hold every number of §10.2; nothing in the Tailwind preset changed. The room is the page's
  layout width (the window less its scrollbar).
- **At least 24px clear, not 16.** The club's current-row square sits 17px left of the column, so
  16 would cut it. On a narrow desktop the club gives up width first (to 200), then the desk's
  panels (to 280), so the `Highlights` card keeps its 320 as long as it can: at 1280 with a
  classic scrollbar the club is 200 and the panels 317; with overlay scrollbars 208 and 320.
  Below 1280 there is no desk, so the panels never reach 280.
- **`lg` to `xl` on every route.** The shell is the club and 680 there on Learn and Settings
  too, so their main area is 680 below `xl` and 1024 from it; the batch page fits (blocks under
  Continue below `xl`, its 300px side column from it, 703px left for the page at 1280).
- **Class and bonus-video pages** sit in the same shell, so with the club folded the stage is at
  most 1264 wide (1384 before). Not opened while checking this build.
- **The feed's right line** shows from `lg` on community routes, so between `lg` and `xl`, with
  no desk, the feed still has both lines. Learn and Settings have the left one only.
- **The desk** is mounted only from `xl`, so its card never turns while hidden. Its groups are
  18px apart with each label 8px over its panel (`own.css` `.lbl`), for Keep learning and
  Rewards too.
- **The progress panel's** sections are 16px in on every side (§10.7), where `own.css` has 14 at
  the top; the month's total shows once the activity is in, not a placeholder while it loads.
  Beside the rank the XP sentence is its short form on one line ("65 XP to next level", "Top
  rank"), as in the mock-up, since the staircase's leader names the next rank; the staircase's
  accessible name keeps the full sentence, and Progress, the profile and the tile keep theirs.
- **The club** reaches 24px into the gutter to hold the square; the rows' wash runs 12px past the
  glyph and the label. The mobile menu pads its rows 24px so the square fits there too.
- **The lockup** sits on the club's edge with no nudge: the kit sizes it by its artwork, so the
  mock-up's `margin-left: -5px` on a padded artboard is the same place.
- **Community and Learn** are centred on the top bar, where the mock-ups start them at the main
  column's left edge (Himanshu, 2026-11-26, "not center aligned"; 10.2 now says so).
- **Home:** the prompt is Nib Pro `xl` (18px, leading 26) as §10.4 says, where the mock-up draws
  20px; the heading "Feed" is visually hidden at every width; below `lg` the bar's glyph is the
  hamburger of `MenuButton` and the lockup 18px of artwork; the poll glyph is `ChartBar`.
- **Channel page:** the band stays put at every width, where the mock-up scrolls it with the page
  (Himanshu, 2026-11-26: "the header should be fixed"): from `lg` it sticks at the top of the
  page scroller with its 12px of paper above it, from `md` to `lg` it is fixed above the feed's
  scroll, and below `md` the 44px band is fixed flush under the page header, the header's
  hairline the one line between them (the first post at 123 at 390 by 844, 8px under the band);
  the name and the description share a baseline and the name truncates last; a channel that is
  not found keeps today's page header at every width.
- **Phone posts** run edge to edge with their words 16px in. Where scrollbars take room (a
  narrow desktop window), a screen's scroll keeps its scrollbar's room and the header above it
  leaves the same room, so the title and the cards share one axis.
- **`Highlights` on the desk:** the buttons have no arrow (§10.6 says an `sm` button); the
  squares and pause sit 12px after the showing slide's button; the pixel edge is 16px on the
  desk and 8px on a tile, not 26, so it never runs under the words; the words' box narrows when
  the card is narrower than 312; a white tile's action is `brand-strong`. On the blue and black
  slides the keyboard ring is white (the kit's `on-brand` button carries it; the squares and pause
  take it from the showing slide), on the white ones the brand ring; a tile is one button whose
  ring falls on the paper outside it, so it keeps the brand ring. A hidden slide's button is out
  of the tab order (`tabIndex` -1).
- **Byline:** feed posts have no menu button (they never had one; the post page keeps its own);
  the channel chip has its own accessible name; "reposted" and the like stay at the left.
- **Polls:** rows 36px, 6px apart and 12px under the question, on every screen with a post.
- **Kit:** `currentState` (the current link's `aria-current`) is the kit's, used by
  `UnderlineTab` and the app's rows; with `labels={false}` the ladder drops the star too; the next rung's name is mirrored
  over rungs 5 and 6 so it stays inside the box; `UnderlineTab` pads 18 by default and
  `UnderlineTabs` 14.

## 11. The climb (2026-11-26)

Himanshu's colleagues rejected the Direction 3 and §10 build ("no vibe", colour "unprofessional").
He asked for five clean-slate designs; the team was "very much excited" about the fifth, **The
climb**, and he approved this plan: the four changes in §11.1 and a first build on **the shell
chrome, Home and the batch page only**, judged in his running app before anything else rolls.

**Visual source of truth (open the files, no server):**
`/Users/himanshumishra/Developer/onli/brand-mockups/five/climb/`: `home.html`, `batch.html`,
`phone-home.html`, `phone-batch.html`, `climb.css` (every size, colour and radius is literal
there; read `.top`, `.dock`, `.orbs`, `.compose`, `.chip`, `.card`, `.climb`, `.road` and the
phone rules), `climb.js`, `shots/home.png`, `shots/batch.png`, `shots/phone.png`. The mock
draws 14px body and 13px meta, which are the app's real sizes. Brief and rules the mock was
built under: `brand-mockups/five/_shared/BRIEF.md` §2. Where this section and the mock-up
disagree, this section wins.

### 11.1 The idea, and the four changes to the mock-up
**Colour is earned.** The interface is neutral (ground `paper` #F2F2F3, white surfaces, `ink`
black) with Club Blue for every action and selection. The spectrum (yellow, orange, pink-red,
lavender, light blue, Club Blue) appears **only** where the member has progressed: their own rank
ring, the climb chart, the streak ring, the course roadmap's completed part and nodes, a video
scrub bar's played part, and the brand's logo art.
Nowhere else: not on chrome, not on other members, not behind body copy.

**Shapes:** pills and circles (the logo's circle is the community); cards radius 24, inner
tiles 16, controls full. No hairline borders on cards; no vertical divider lines anywhere.
**One 6px Club Blue frame (radius 24) per page, around the thing the member is working on:**
the composer on Home, the Continue card on the batch page. **Write** is a black pill with a blue
circle at its right holding the white spark. The **dock** is a black pill.

Four changes to the mock-up (decided with Himanshu 2026-11-26):
1. **Rank rings on the member's own avatar only** (the dock's Profile item, the climb panel, the
   profile). Every other author shows the rank as text through today's `AuthorRank` byline rule
   (the lowest ranks stay hidden by the config cutoff); no ring, no rank colour on their avatar.
   2026-12-01, Himanshu: another member's profile page shows their rank's colour too, the ring on
   the page's photo and the wash; their photo everywhere else (feed, lists, rows) has no ring.
2. **The dock is one component** (`Dock`) so a conventional bar can replace it if his colleagues
   prefer one; and **content always clears it** (§11.3), unlike the mock's screenshots.
3. **The climb chart is the rank ladder, not a time series** (§11.5): no server change, no XP
   number, no dates.
4. **The profile's gradient wash is not in this build.**

Differences from the mock-up chosen by the spec writer (reported to him with the build): the
roadmap's connector is a straight 2px line (not the mock's curve); the highlight chips also show
on phones and below `xl`; the phone keeps 12px gutters with no clipping.

### 11.2 Kit (`onli-ui`)
- **Radii** (`src/tokens/shape.ts`): `none` 0, `sm` 8, `md` 12, `lg` 16, `xl` 24, `full`
  (reversing §8.2's none/full). Put `rounded-*` back on kit components: `Button` full (heights
  28 `sm`, 36 `md`, 40 `lg`), `Card` `xl`, `Input` `md` (a search or composer field is `full`),
  `Chip`, `Tag`, `Badge`, `Segmented` full, menus and popovers `lg`, dialogs `xl`. This touches
  every screen on purpose; do not undo a radius to keep a screen as it was.
- **Shadows:** add `float` for the dock: `0 1px 2px rgba(10,10,10,.08), 0 8px 24px
  rgba(10,10,10,.14), 0 24px 48px rgba(10,10,10,.12)`. `pop` stays for menus and dialogs.
- **Rank colours** `rank-1..6` become `#F7D117 #EE8B3B #E8557A #9C8CF0 #4F86F2 #005BEA` and the
  `spectrum` stops follow the mock's `--spec` (31 stops in `climb.css`). `rankColor` and the
  insignia keep their API. Check where a rank colour is a text or icon tone (§8.2 says fills only).
- **`Segmented` `variant="pill"`** (Top/New): a white pill track with a 1px `line` edge, the
  thumb a black pill sliding under the current label (white text), 36px tall. Existing callers
  keep the default look but get the radii. *Amended 2026-12-14:* the thumb springs to the new
  option on the dock's spring (§11.11).
- **`ClimbChart`** (§11.5), **`SparkGlyph`** (the white four-point star in Write's circle; take
  the path from the brand star in `_shared/logos/onli-star-icon` or the mock's inline svg),
  **`Ring`** (a circular progress arc, `stroke-dasharray`, used by the streak, the Continue chip,
  the course-progress pill and the avatar's rank ring) with its pure geometry in
  `src/progress-art.ts` and `bun test`s.
- **`Avatar`**: the existing `rankStep` ring prop stays and is passed only for the member's own
  avatar; ring = 2px, 4px outside the photo, in `rankColor`. Remove the byline staircase glyph
  from `AuthorRank` if it draws one.
- Run `bun run generate`; diff `src/css/theme.css`. The panels (`onli-admin`) read that file: if a
  radius or colour change alters a panel's look, **stop and report**; do not edit `onli-admin`.
- Docs: `docs/COMPONENTS.md`, `docs/TOKENS.md` (generated), this file's status block.

### 11.3 Shell chrome (every member route; the `branding` branch of `onli-app`)
- **Top bar, `lg` and up:** 56px (`TOP_BAR` 52 becomes 56 everywhere it is read), `paper`, no
  hairline, fixed above the page scroller as today. Left: `Wordmark` (the black wordmark with
  blue spark, 30px high; replaces the Club/Cohort lockup everywhere) linking home. Right: a 40px
  `IconButton` with the settings gear that opens today's account menu (Your profile, Settings,
  Help and support, Sign out), then **Write** (black pill, 40px, label Garet 480 white, a 28px
  blue circle at its right with `SparkGlyph`; behaves exactly as today's top-bar Write, including
  the channel param). Community, Learn, Search, the bell and the avatar leave the bar: they live
  in the dock.
- **The climb line:** a 4px strip at the very top of the window above the bar, `spectrum` over
  `fraction` of the width, where fraction = (rank step - 1 + progress to next) / 6 from `/api/me`
  (`standing(me)` has the pieces), rounded on its right end. Members only; hidden on bare routes.
  **Removed 2026-12-09 (his call, "remove this bar"):** there is no strip at the top of the window.
- **Dock, every width, members only:** fixed to the window, bottom centre, black (`ink`) pill,
  60px tall, shadow `float`, 24px above the bottom edge (phones: 12px plus the safe area). Items:
  Community, Learn, Search, Activity, Profile = the five tabs' routes and today's `leaveTo` /
  `tabPress` behaviour (pressing the current tab pops to its hub). Unselected: glyph only (22px,
  white at 72%). Selected: a white pill (ink glyph and label Garet 480 14px). Activity carries
  today's `CountBadge` in blue. Profile shows the member's own avatar (28px) with its rank ring.
  Desktop: auto width (about 560 with the selected label). Phone: the window width minus 24, the
  items sharing it equally. **Never size from a measured width** (the Android shrink loop,
  `docs/ARCHITECTURE.md`): cell widths come from `useWindowDimensions`. *Amended by §11.11:* from
  `md` every place shows its glyph and label, as the mock-up's `.dock`; on a phone the idle
  places are glyphs and the current one is labelled, in cells worked out from the window; the
  white pill glides. *Amended 2026-12-14:* on a phone the current place is as wide as its label
  needs, so the dock changes width with it, and the dock moves on a spring (§11.11).
  It replaces `TabBar` (its sliding square goes; keep its rules: `tabBarShown` and the phone
  post page hiding it, the `TabBarHeight` context, the press scale, reduced motion).
- **Clearance:** from `lg` the page scroller runs behind the dock and every page ends with 108px
  of padding (dock 60 + 24 + 24) plus, on the web, a 40px fade from `paper` to transparent over
  the dock's strip (CSS gradient, pointer-events none; there is no linear-gradient dependency
  and none is to be added). Below `lg` each tab's scene ends above the dock (today's rule), so a
  scrollbar never runs behind it. The last post or row must be fully visible above the dock
  after scrolling to the end.
- **Left column ("club"):** Community routes get `ChannelOrbs` (§11.4) in its place. Settings
  routes keep today's `Sidebar` (it holds the Settings list). Learn routes have no left column
  (the Learn hub lists the courses itself); class and bonus-video pages are as today. Remove
  `ColumnRule` and the `hasRail`-driven divider; no vertical lines remain.
- **Shell widths** (`SHELL`, `useShell`): orbs 76, gap 40, main 600, gap 40, desk 340, centred as
  one block (1096 wide with the desk); the top bar's Wordmark sits at the block's left edge, Write
  at its right edge, the dock on the window's centre. Narrow desktops give the desk's 340 and the
  gaps up first (down to 300 and 24), then nothing scrolls sideways; the main column stays 600.
  Without the desk (`lg` to `xl`) the block is orbs + main, centred. Learn and Settings keep their
  main areas inside the same block width so the bar's ends never move between routes.
  Updated on 1 December 2026 (main 680, desk 360); see the later decision entry around line 3246.
- **Phone, Home and the batch page:** below `lg` the header is a 56px row: `Wordmark` left,
  Write right (smaller: 36px). `HomeBar` and its menu button go (the orbs row replaces the menu).
  Other screens keep their `PageHeader`.
- *Added by §11.11:* every screen on the web enters with a fade and an 8px rise.

### 11.4 Home
- **`ChannelOrbs`**: a column from `lg`, sticky in the page (`useSideColumn`), and a horizontal
  scrolling row under the header below `lg` (cut off at the right edge so it reads as scrollable).
  Each orb: a 52px white circle (a 1px `line` edge, the channel's own `ChannelGlyph` at 24px) over
  a 12px label (the channel's name on one line, ellipsis, 76px wide). Current: a 2px `brand` ring
  with a `brand-subtle` fill. Order: Following (a `Users` glyph; Home's feed), the member's joined
  channels in the order the sidebar uses today, then All channels (a grid glyph; `/channels`). A
  6px `brand` dot at an orb's top right where the sidebar knows the channel has new posts; where
  no such datum exists, draw none and report it.
- **Heading:** "Community" in Nib Pro 600 28/34 and under it `Following {n} channels and {m}
  people` in `ink-muted` 13/18 ({n} the joined channels, {m} = `me.followingCount`). Top/New is the pill `Segmented` at the right of the heading's row. *§11.11:* Home's New is `GET /api/feed/new`, and a channel's page has the same head (its glyph, name and description).
- **Composer** (`ComposerCard`): the one blue-framed object: radius 24, a 6px `brand` frame, 16px
  padding; the member's avatar (own ring) beside a pill field (`paper` fill) "What are you
  working on, {first name}?" that opens compose as today; a tools row under it: Photo, Video and
  Poll as text-and-glyph buttons (each opens compose as today, with that attachment if the
  composer supports preselection; otherwise plain compose; there is no Link tool, a link is
  pasted into the text), and the current channel as a small pill at the right. Below `lg` the floating Write button goes (the bar's Write replaces it).
- **Highlights chips** (§11.6) under the composer, then the feed. *Superseded by §13.3: the banner
  carousel.*
- **Feed posts** (`PostCard` and its parts): each post a white card, radius 24, 12px apart on the
  paper, no border, 20px padding (16 on a phone). Byline: avatar 40 (no ring), name Garet 480 15,
  rank text 13 `ink-muted` by today's rule, role pill (Mentor `brand` fill, Team `ink` fill,
  white 12px text, 20px tall, full), then the channel's glyph and name and the time, options
  at the right. Body 15/22; the short-post lead (§8.5) stays. Photos and video radius 16 and
  inside the padding; poll rows are pills with their fill in `brand-subtle` and the member's own
  vote in `brand`; link card, repost embed and comments radius 16 on `paper`. Liked = `brand`.
  Post, comment and poll behaviour does not change.
- **Desk** (`xl` and up, sticky, 340 wide, panels 12px apart, each a white card radius 24,
  padding 20), in order: **Your climb** (the title in Nib Pro 600 20, `Your progress` link to
  `/progress` (`Standing` until 2026-12-01, Himanshu: "Yes, rename it"), the rank name and `{n}% of the way to {next}` from `standing(me)`, the
  `ClimbChart`, and the hint line about what moves you up only if today's rail has one);
  **Streak** (a 76px `Ring` filled to the month's progress toward the next streak mark if the
  data has one, otherwise the ring's fill is the week's days; the day count in Nib Pro, the rest
  day with a shield glyph, `StreakRepair` as today, the "Ends tonight" chip in warning tones when
  at risk); **Up next** (the next live or upcoming class from the member's batch: date block,
  title, time and mentor, a ghost pill "Join" that is disabled until it starts and says "Join
  opens when the class starts", then the class after it); **Reward ready** (the reward, its
  code and a Copy pill) only when one is ready; **Keep learning** as today only when the member
  has a second course. The streak's data, the repair flow and every query stay as they are.

### 11.5 `ClimbChart` (kit)
- Props: `step` (1..6), `fraction` (0..1), `names` (the six rank names, from `useRanks()`),
  `accessibilityLabel`. 300 by about 190 drawn with `react-native-svg`.
- Six horizontal dotted guide lines evenly spaced, Master at the top. At the right edge each
  line's rank name (13px, `ink-muted`, the current one `ink` 480) with a 10px marker: open
  ring for ranks above the member, filled in `rankColor` for those reached and the current.
- A smooth monotone area rises from the bottom-left to the "you are here" point at the right end
  of the current guide line + `fraction` of the way to the next; height = (step - 1 + fraction)
  / 5 of the span between the Beginner and Master lines. Fill: the vertical `spectrum` (yellow at
  the bottom, up to the current colour) at 55% opacity on white; a 2px stroke along the top in
  the same gradient; a dot with a white 2px edge at the point, a black pill "You are here" to its
  left and the `{n}%` in Nib Pro 600 above it.
- No dates, no x axis, no points: it states rank position only. At Master the point sits on the
  top line and the percentage is dropped.
- Pure geometry (`climbPoints`, the path, label positions) in `src/progress-art.ts` with tests
  for step 1 at 0, step 3 at 0.62, step 6; `accessibilityLabel` "{rank}, {distance}" as the
  staircase has.

### 11.6 Highlights as chips
**Superseded by §13.3 and §13.8 (2026-11-26):** the chips (`HighlightChips`) are gone; Home has the
banner carousel under the composer again.

`highlights.ts` keeps what it has: which slides exist (course, next class, reward ready,
certificate), their windows, their strings and their tests. The carousel behaviour (rotation,
pause, dots, slide transitions) goes, with its tests. `Highlights` becomes `HighlightChips`: a
row of pill chips (68px, `surface`, radius full, 16px padding): a 44px `Ring` (the course's
progress) or a 44px tinted circle with the slide's glyph, the kicker (13px `ink-muted`), the title
(Garet 480 15, one line, ellipsis) and a sub line (13px), and a chevron; tapping does what the
slide's action does today. From `xl` the strip shows the course and certificate chips only (Up
next and Reward live on the desk); below `xl` it shows every slide that exists, two to a row at
`md`, a horizontal scroll on phones. Nothing shows when there are no slides. Record in §9 that it
is superseded.

### 11.7 The batch page (`batch/[slug]/index.tsx`, `ContinueCard`, `CourseContent`, `BatchAside`)
- **Header block** (in the page, replacing `PageHeader` from `lg`; a phone keeps `PageHeader
  back`): a breadcrumb row `Learn` chevron `{batch name}` (13px), the course title in Nib Pro 600
  28/34, then a facts row: the batch name as an `ink` pill, a calendar glyph and the dates, a
  people glyph and mentors and member count (only data the batch has), and at the right a white
  pill with a 24px `Ring` and `{n} of {m} classes watched`.
- **Continue** (the page's blue-framed object, `ContinueCard`'s logic and data unchanged): radius
  24, 6px `brand` frame, white inside; at the left a 16:9 poster (the class's thumbnail or the
  video's frame; radius 16, a centred 56px white play circle, a 4px `spectrum` progress line at
  its base showing the watched fraction), at the right the kicker `Continue, Week {n}`, the class
  title in Nib Pro 600 26/32, one line of the class description if the data has one, then a black
  pill "Continue from {mm:ss}" (or "Start class") and a ghost pill with the note count when
  there are notes. Below `md` the poster goes over the text.
- **Course content as a roadmap:** a heading row (Nib Pro 600 20 "Course content", a ghost pill
  "Expand all"). Weeks stacked, each with a node on a vertical rail at the left: a 36px circle
  (completed: filled with the `spectrum` colour sampled at the section's position, i/(n-1), with a
  white number in Nib Pro, the week's number when its title is "Week N" and a dot for any other
  section (`weekOf`, `course-content.tsx`); the current week 52px, ringed in the same colour, white number;
  future weeks a 2px `line-strong` outline, `ink-muted` number). The rail is a 2px `line` vertical
  through the nodes' centres; its completed part, down to the current node, is the vertical
  `spectrum` (straight line, §11.1). A week's header row (white card radius 24, 56px): "Week {n}"
  13px muted, the section title in Nib Pro 600 20, a status chip ("All watched" with a check;
  `{x} of {y} watched`; "You are here" as a black pill on the current week) and a chevron.
  Expanded: the class rows inside (radius 16 on `paper` at hover): a status glyph (check circle
  watched, play circle in progress, a blue dot live, calendar upcoming, film bonus), title Garet
  480, a meta line (`Recorded, 40 min`, `Live class, Thu 7:30 pm IST`), at the right the state
  text or `12:40 of 33:10` with a 56px `spectrum` mini bar. Opening a class, the current week
  open by default, expand all, the bonus-video rows, cancelled classes and the live "Join" are
  today's logic. Weeks 4 to 6 etc. are collapsed future nodes.
- **Side column, `xl` and up** (`BatchAside`): the same blocks (Mentors, Your notes, Resources,
  Homework where today's data has it, the certificate hint) as white cards radius 24, 20px
  padding, 12px apart, Mentors' avatars without rings, note timestamps as black pills. Below `xl`
  `BatchBlocks` stack under Continue as today. The aside scrolls inside itself when taller than
  the window, as today.

### 11.8 Not in this build
The climb looks of Search, Activity, Profile (and its gradient wash), Settings, the class page,
compose and edit dialogs, sign-in, onboarding, the certificate page and phone Learn hub. They
keep their layout and content, sit in the new chrome, and take the new radii, colours and
shadows through the kit. Nothing in `onli-admin`, `onli-server` or `onli-creators` changes.
Server-side: the weekly climb series is a later question (a time-series chart would need an
endpoint, and must still show no XP numbers).

### 11.9 Rules and acceptance
Rules from §0 and BRIEF.md §2 hold: no `uppercase`, no "·" or "•" separators, no bracket or
slash devices, no Bleur Neue, Garet weights 400, 440, 480 only, copy unchanged, no "Soon" rows.
Checks (the reviewer re-runs them): kit `bun run lint`, `typecheck`, `test`, `generate` leaves no
second diff; app `bun run lint`, `bun run test`, the sibling typecheck of `docs/ARCHITECTURE.md`;
admin's sibling typecheck and tests still pass (no admin edit). On screen at 1440x900, 1280x800,
1100x800 and 390x844 in Himanshu's running app after he restarts Expo with `-c` (the preset
changes): Home's first post starts within 30px of the mock's, no horizontal scroll, the dock
never covers the last post or row after scrolling to the end, exactly one blue frame per page,
no avatar but the member's own wears a ring, spectrum appears only where §11.1 lists it, the
bar's Wordmark and Write and the dock sit on the same axis on Home, Learn and Settings, Back
and tab switches still restore scroll, compose still opens on the current channel, the batch
page's Continue, expand all and class opening work. Review rounds go to the same Opus
implementer. **Stop and report** instead of guessing when: a datum the spec names does not
exist, a kit radius change alters the admin panel, a route loses its only navigation, or the
page-scroll mechanics fight the dock.

### 11.10 Build: where it differs from §11 (2026-11-26)
*Superseded in part by §11.11:* Top/New on Home now exists; the dock is labelled from `md` and
no longer gives the current phone item three shares; the channel page has the climb's head and
composer.
Checked by lint, typecheck and tests and by reading the code against the mock-up; nothing seen on
screen yet.
- **Data that does not exist, so nothing is drawn:** Top/New on Home (the home feed is ranked
  only, with no newest-first endpoint; the kit's `Segmented variant="pill"` is built and has no
  user yet); an orb's new-posts dot (the channel list has no such flag); the course chip's
  progress `Ring` and the batch header's "{n} of {m} classes watched" (no watched count; the chip
  shows its glyph like the others); the batch's member count; the road's "All watched" and "{x}
  of {y} watched" chips and the class rows' watched, in-progress and "12:40 of 33:10" states
  (class rows keep today's states: recording, join link, scheduled, cancelled); the Up next
  class's mentor (mentors belong to the batch); a next streak mark (the streak ring is the share
  of the last seven days with activity); a hint about what moves you up (today's rail has none);
  the Continue poster's image (a class has no thumbnail, and fetching its recording's poster
  would count a class start, so the poster is an `ink` plane with the play circle).
- **Data read that §11 implies:** "Continue from {m:ss}" and the poster's watched line come from
  the player's saved place on this device (`playback-position:class:<id>`, now
  `readPosition` in `onli-app/src/lib/course.ts`); the road's passed sections are those before
  the current one by date (today's `currentSectionId`), all of them once the batch has ended;
  the Continue card's notes pill counts the member's notes on the batch (`noteCount`), not on
  the class.
- **Chosen where §11 and the mock-up or the rules met:** the batch page keeps `PageHeader back`
  on a phone (§11.7 and the phone mock-up), not §11.3's wordmark row, which only Home has; the
  phone dock gives the current item three shares of its width and the others one, since equal
  shares cut "Community" off on a 360px phone; idle dock glyphs are `ink-inverse-muted` (62%, the
  nearest token to 72%), and from `md` the dock is glyphs plus the current label, so narrower
  than 560; the road's node numbers are ink on the light first 70% of the spectrum and white on
  the blues (white on yellow is 1.5:1); "Ends tonight" uses the danger tones (the kit has no
  warning tone) beside today's at-risk line; the Wordmark is 21px of artwork in the top bar and
  17 on a phone, the mock-up's 30px and 24px logo measured on its padded artboard;
  Home's "Community" heading shows from `lg` and is there for assistive tech only
  below it, as the phone mock-up has no heading; the composer always asks "What are you working
  on", one of today's five openers, and shows no channel pill, since it opens on no channel
  (onli-server/docs/CHANNEL-CHOICE-2026-11-17.md); the byline is the mock-up's two lines (name
  and standing, then the channel and the time), "Pinned" over it, "Edited" as its own word; the
  batch's side column keeps today's blocks (certificate, Mentors, Your notes) as cards, with no
  Resources or Homework block (resources are in the road's sections, homework on the class
  page); the Settings list keeps 240px, so from `lg` to `xl` Settings' main area is 476.
- **Kit:** `Ring` draws its filled part as 48 short arcs per turn, each in the spectrum at its
  place (the mock-up's way), rather than one `stroke-dasharray` circle, which can only take one
  colour; the avatar's rank ring is a bordered view, not a `Ring`. `Button` gains `ink` (the
  black pill) and its `secondary` became the ghost pill (a `line-strong` edge that turns ink
  under the pointer); `md` is 36px and `lg` pads 20; `IconButton` gains `box="lg"` (40px);
  `IconTile` is round; `Card` has no border; `Wordmark` takes a px size; `spectrumAt` is
  exported. Deleted as their last users went: `Staircase` and `ladder`, `PixelGrid` and
  `pixelGrid`, `Dither` and `src/dither.ts`, `Lockup` and the lockup artwork, `GradientSquare`,
  `STAR`, the `UnderlineTab` export, and the `brand-texture`, `brand-on-ink` and `heat-0` tokens.
- **App:** deleted `TabBar` (`tab-bar.tsx`; its height context and inset moved to `screen.tsx`),
  `RightRail`, the carousel (`highlights.tsx`, `highlight-slides.tsx`, `highlight-squares.tsx`)
  and its autoplay rules and tests, `ActivityBell` and `ActivityList`'s panel mode (the bell
  left the bar), `ColumnRule`, the sidebar's fold and `isLessonRoute`, Home's `HomeBar` and
  floating Write, and the menu panels' `hubs` prop. On the desktop Learn has no left column, so
  Rewards and Your notes are reached from Progress, the batch page and the notes panel (and the
  menu below `lg`). `assets/brand/ph-glow.jpg` and `ph-camera.jpg` are no longer referenced.
- **Outside these files:** onli-creators reads the sibling kit and uses `rounded-lg`, `-md` and
  `-xl`, which drew square on `branding` and draw rounded again now.

### 11.11 Round 2 (2026-11-26)
Himanshu saw round 1 running and said it did not look like the screenshots: the channel page's
head ("the tabs don't look right"), the dock, and no animation when the page changes. Built the
same day and checked in his running app at 1440, 1280 and 390.
- **One head for Home and a channel** (`FeedHeading` in onli-app): from `lg`, at the main
  column's top, the title in Nib Pro 600 28/34 (a channel's behind its `ChannelGlyph` at 28) over
  one line in 13px `ink-muted` (Home: "Following {n} channels and {m} people"; a channel: its
  description, one line), and at the right Top and New as the kit's pill `Segmented` (36px, a
  white track on a 1px `line` edge, a black sliding thumb, Garet 480 at 14 with the flame and the
  clock, `Segmented` gaining an option `icon`). No band, no hairline and no back arrow from `lg`;
  below `lg` the screen's header row (Home's wordmark row, a channel's `PageHeader back`), the
  orbs' row, then Top / New at the left with the member's climb at the right (a 32px `Ring`, the
  rank and "{n}% to {next}", as phone-home.html). A channel's page then has the blue-framed
  composer opening on it, with its glyph and name as a pill at the tools' right from `md` (on a
  phone the row has no room for it), its pinned posts and its feed; its orb is the current one.
  `ChannelBand` and the kit's `UnderlineTabs` are deleted. A channel no longer has the floating
  Write (the composer is the way to write there, as on Home); a tag keeps it.
- **Home's New**: `GET /api/feed/new` in onli-server, cursor-paginated as a channel's New, the
  newest posts from exactly the channels the member has joined (`listPostsNew` gains a
  `channelIds` filter; none joined, an empty page; plain reposts keep their card), with
  `test/feed-new.test.ts`. No schema change. The app's `useHomeFeed(mode)` mirrors
  `useChannelFeed`.
- **The dock as drawn** (climb.css `.dock`, `.ph .dock`): from `md` 6px round 48px items 2px
  apart, each its 20px glyph and its label at 14 with 8px between, 18px in, idle in the new
  `ink-inverse-soft` (#C9C9CF), the current one in ink on the white pill; the count a 20px blue
  pill after Activity's label; Profile the member's 30px photo with its ring, 6px in. It is about
  610 wide at 1440 (the mock-up's 640 includes a two-digit count) and the same on every tab. On a
  phone 5px round 46px items, 14px over the safe area, idle places their glyph alone, the current
  one labelled in a 140px cell, so the dock is 334 at 390 whichever place is current; the count
  an 18px pill at the glyph's corner. *Amended 2026-12-14 (Himanshu: the 140px cell left
  "Profile" with room to spare):* the current place is as wide as what it holds, its glyph 16px
  in (Profile's photo 8, its ring round with the pill's end), its label 8px after and 18px after
  the label (16 on Profile), the places 2px apart; so at 375 the dock is 301 wide on Community,
  256 on Learn, 284 on Members and 262 on Profile, and its glyphs alone, 200, on Search and
  Activity. A window too narrow for a label gives it what is left and ends it in an ellipsis
  (at 320 "Community" still fits). Each label is measured by itself, never the dock
  (`phoneDockCells`, `phonePlaceWidth`; onli-app `docs/ARCHITECTURE.md` → The dock).
- **Animation:** the dock's white pill glides to the new place (translate and width, 260ms,
  `easeCSS.inOut`), the phone's cells widening and narrowing with it, the glyph's two colours
  cross-fading (*amended 2026-12-14, Himanshu: "bouncy fluffy", in sync, "ultra smooth on
  mobile, no lag":* the dock moves on a spring at every width, the kit's `SPRING`, 7% past
  its mark, there in 190ms, settled by 640ms, the one motion allowed past 300ms. On a phone the
  places widen and narrow on it, so the dock's width overshoots and settles, and the pill travels
  in step and settles with its place, never leaving the dock; every piece moves by `transform`
  alone, so a page busy opening cannot stall it, and a tap moves the dock a frame before the tab
  opens. From `md`, where the dock's width never changes, the pill's front end overshoots as far
  as the row leaves it, none at its first and last places, and its back end sinks at most half
  its new place's padding into it. Under reduced motion nothing moves. onli-app
  `docs/MOTION.md` → Dock. *Same day, Himanshu: "do the same for tablets and desktop and also
  our tabs should have this as well":* from `md` too the pill moves by `transform` alone, and
  every switch's thumb, `Segmented`, springs the same way, its ends capped as the dock's are;
  the spring is the kit's, `tokens.motion.spring`, `COMPONENTS.md` → SpringView); every screen on the web enters with a fade from 8px down (240ms, ease-out) on
  each tab change, push and Back, animating `top` (not a transform) so no fixed child is ever
  re-anchored; none under reduced motion. Native keeps its navigators' transitions.
- **Still different from the screenshots:** every dock label is Garet 440 (the mock-up sets the
  current one at 480, which would change the dock's width between tabs); on a phone the Profile
  place shows its label when current (the mock-up hides it, which would narrow the dock); the
  current phone place keeps 16px before its glyph rather than hugging its label (the widths are
  arithmetic, never measured; *amended 2026-12-14:* it hugs its label now, each label measured
  by itself); the members and data are Himanshu's local data, not the mock-up's
  sample content (Meera, the cohort's posts, a 5 count).

## 12. Rolling The climb out to every other screen (2026-11-26)

Himanshu approved §11 on screen ("looks right") and said to roll it out. §11 is the look; this
section says where each remaining screen gets it, which mock-up it follows and which decisions
were taken because no mock-up exists. Five batches, built one after another by one implementer
each, every batch seen on screen (1440, 1280, 1100, 390) and approved before the next.

### 12.0 Rules for every batch
- **Sources of truth, in this order:** this section, §11 (and §11.10/§11.11 where the build
  differs), the mock-up named for the screen in `brand-mockups/five/climb/` (`profile.html`,
  `activity.html`, `class.html`, `signin.html`, `compose.html`, `phone-*.html`, `climb.css`, and
  the PNGs in `shots/`), then the running app. **Compare each screen side by side with its mock-up
  PNG before calling it done** (a first build kept glyph-only dock items against the mock and
  nobody noticed until Himanshu looked). A screen with no mock-up takes the shared patterns of
  §12.1 and nothing else: no new device, no new colour.
- **Shared patterns** (use the existing pieces, add new ones to the kit only when two or more
  screens need them):
  - **Heading row** (`FeedHeading`): Nib Pro 600 28/34 title, one muted 13/18 line under it, an
    optional pill control group at the right (Top/New, a segmented filter). Every screen's title
    is this, not `PageHeader`'s band. Below `lg` a screen reached by a push keeps a 40px round
    back button (white, 1px `line` edge) before the title; at `lg` and up there is no back button
    (the orbs, the dock and the browser's Back say where you are).
  - **Cards:** white, radius 24, no border, 20px padding (on a phone 16 in posts, comments, channel
    tiles, notes and the composer, 20 in every other card, §26), 12px apart on `paper`.
    Rows inside a card are separated by 12px of space or a 1px `line` inset, never a full-bleed
    divider. A list of people or items is ONE card with rows (radius 16 on hover).
  - **Controls:** pills (28, 36, 40), inputs `md` (a search or composer field `full`), chips and
    tags `full`; filters are the `Segmented variant="pill"`; a `Segmented` default or an
    underline tab must not remain anywhere.
  - **One blue frame (6px, radius 24) per page**, around what the member is working on: the
    composer, the Continue card, a class page's homework (or its notes box when there is no
    homework), a dialog's own sheet. Never two on a page.
  - **Spectrum** only where §11.1 lists it, plus a video scrub bar's played part.
  - **The desk** (right column, `xl` and up) shows on Home, channel, tag, All channels, Search and
    the post page only (§11.4). It does not show on Profile, Progress, Activity, Learn or
    Settings; those screens use the room (the main area is 600 wide at `lg`, up to the shell's
    full 1096 when they are two-column layouts, as the mock-up draws them).
  - **Rank on other members:** wherever a member other than you is shown, their rank follows the
    `AuthorRank` byline cutoff (§11.1.1): as text, never as a ring or a wash, and below the
    cutoff nothing. A rank ring or rank-coloured wash belongs to YOUR OWN avatar and profile.
- **Data:** use only what exists; where a mock-up element needs missing data, draw nothing and
  list it. **No XP numbers anywhere** (the ladder shows the rank name and the distance only), no
  figure that is two shown figures subtracted. Product wording does not change: keep each
  screen's strings; the mock-up's sample copy is not product copy.
- **Rules that hold:** §0, `brand-mockups/five/_shared/BRIEF.md` §2 (no uppercase, no "·" or "•",
  no bracket or slash devices, Garet 400/440/480 only, sentence case), minimal comments, docs in
  the same change, never a server, never git add/commit. Update `COMPONENTS.md`,
  `docs/ARCHITECTURE.md` of the app and a `12.n Build: where it differs` subsection per batch.
- **Motion:** the page fade and the dock's glide are already global (§11.11); a new screen needs
  nothing extra. Press feedback on every new pressable (the kit's `press` scale).
- **Each batch's report** lists, per screen: what was built, how it differs from the mock-up
  and why, missing data, and anything still different. Checks as §11.9. Stop and report when
  a screen's structure cannot take the pattern without a behaviour change.

### 12.1 Batch A: the profile family
Screens: `/profile` and `/user/[idOrHandle]` (own and other, public visitors included),
`/user/[idOrHandle]/follows`, `/progress`, `/rewards`, `/notes`. Mock-up: `profile.html`,
`phone-profile.html`, `shots/profile.png`.
- **Profile header:** the mock's wash, **toned down as agreed**: 168px tall, a vertical fade from
  the wash to `paper`; the wash runs from the Beginner colour to the member's CURRENT rank colour
  only (Beginner is a soft solid yellow, Master the full spectrum ending in Club Blue), not the
  mock's full-width rainbow for everyone. On another member's profile the wash and ring follow
  §12.0's rank rule (below the cutoff or a visitor: a neutral grey-to-`paper` wash, no ring).
  Avatar 112 with the own-rank ring (own profile only), over the card's top edge.
- **Own profile layout** (two columns from `xl`, one below): left (about 740) the identity card
  (name Garet 480 24, handle, role pill, rank pill, bio, location/website/skills as chips, the
  counts as plain stats, Edit profile and Settings pills), the Standing / Posts / Certificates
  pill toggle, then the selected pane: Standing = the larger `ClimbChart` card plus the "What
  moved you up" ledger (today's history, IST day headers, no XP numbers: use the descriptions
  the ledger already has and drop any raw points), Posts = the member's posts as cards,
  Certificates = certificate cards. Right (340): Streak card (ring, 12-week dot graph, rest day,
  repair as today), Badges card (circles: earned lit with their rarity glow in a neutral tone, not
  a spectrum colour; locked with a progress ring and the counter), the latest certificate card
  with both LinkedIn buttons, the reward. Another member's profile: the identity card, a Posts
  pane and Follow; no Standing pane (their ladder stays theirs) unless today's public profile
  shows it. 2026-12-01, Himanshu ("Yes, build it"): the first tab reads Progress (Your climb,
  then Working toward with "{n} to go", the badges still to earn, five, four or three to a row
  by the tab's column) and the side cards are the streak and the earned Badges alone, on your
  profile and on Your progress; the newest certificate and a reward ready left both.
- **Progress page** (`/progress`): the same Standing pane as the profile's, full width, plus the
  rank ladder (six rows, the current one marked, names from `useRanks`) and the badge grid.
- **Rewards:** reward cards (title, code in a pill with Copy, expiry, state chip). **Notes:** the
  batch's notes as cards grouped by class, timestamp pills black. **Follows:** one card of person
  rows with pill Follow buttons.

### 12.2 Batch B: the feed family
Screens: `/notifications` (Activity), `/search`, `/tag/[tag]`, `/channels`, `/post/[id]`,
`/likes/[id]`, `/reposts/[id]`, `/votes/[id]`. Mock-up: `activity.html`, `phone-activity.html`
(Activity only); the others have none: use §12.1's patterns.
- **Activity:** heading row "Activity" with "Mark all as read" as a ghost pill; filters as the pill
  toggle with the app's real filters (All, Unread, Mentions); a centred sheet 680 wide (one white
  card radius 24) of notification rows grouped under day headers in Nib Pro 600 18; each row: the
  actor's avatar (no ring) with a small type badge, the sentence, a muted time, an unread blue
  dot; the like-milestone row carries its count as a `Ring` in the spectrum (a progress moment);
  the streak-at-risk row has its action pill. The bell panel stays removed (§11.11). Behaviour,
  grouping, read states and counts are today's.
- **Search:** heading "Search"; a 48px pill field with the search glyph; the existing scope
  toggle (people, posts, tags, as today) as the pill toggle; results as cards (people rows in one
  card with Follow pills; posts as `PostCard`s; tags as chips with counts); empty and no-result
  states with the kit `EmptyState` on a card. Desk shows.
- **Tag page / All channels:** heading row (`#tag` in Nib Pro and its post count as the muted
  line; "All channels" with the member's count); All channels is a grid of channel cards (a 56
  circle with the channel's glyph, name, description two lines, member count, a Join / Joined
  pill); tag posts as `PostCard`s with Top/New if today's page has both.
- **Post page:** the post as one card; comments in a second card, each with avatar (no ring),
  name 480, rank text by the byline rule, body, like and reply as ghost pills, replies indented
  with a 2px `line` rule; the reply composer is a pill field; below `md` the pinned comment bar
  is a floating pill field above the dock's place (the dock is hidden there today: keep that).
- **Likes / reposts / votes:** one card of person rows; votes rows show the choice as a chip.

### 12.3 Batch C: the Learn family
Screens: `/learn` (hub), `/batch/[slug]/class/[id]`, `/batch/[slug]/resource/[id]` (bonus video),
and the batch page's remaining unthemed parts. Mock-up: `class.html`, `phone-class.html`,
`shots/class.png`; the batch page is §11.7.
- **Learn hub:** heading row "Learn"; one card per course: cover (radius 20, 16:9, or the brand's
  grid on `ink` when there is none), title Nib Pro 600 22, description two lines, and the
  member's batch as an `ink` pill; a chevron pill. Card press scale.
- **Class page** (a contained screen, as today): the player is a radius-24 black card whose scrub
  bar's PLAYED part is the horizontal `spectrum` (the unplayed track white at 28%), note markers as small `brand` ticks, the thumb white; the rest of the player's
  controls keep their behaviour (speed, captions, full screen, picture in picture) restyled as the
  mock's round buttons. Below: the title in Nib Pro 600 28, mentor and status chips, previous and
  next as pills, then **Homework (the page's blue-framed object, or the Notes box when the class
  has no homework)**, Notes (timestamp pills black, an add field at the current time), and
  Resources. The right column (from `xl`): the live Join card (black pill, disabled until the
  class starts), this week's classes as rows, the resource list. The course-content folding of
  the left side stays as today's behaviour but takes the new look, or goes if it has no use here
  (report which). Full-screen video, the page lock and the watch-progress writes are unchanged.
- **Bonus video page:** the same page without Homework.

### 12.4 Batch D: first-run and bare routes
Screens: `/sign-in`, `/onboarding` (all steps), `+not-found`, `/unsubscribe`, the session veil
(wait and error). Mock-up: `signin.html` (both screens), `phone.html` frames. `BrandHero`
(shared by sign-in and onboarding) is rebuilt.
- **Sign-in:** a full-window `spectrum` gradient ending in Club Blue at the bottom right (smooth,
  no banding), the black wordmark at the top left, the 3D spark above a white sheet (radius 24,
  440 wide, 32px padding) holding the existing fields and strings, the 6-digit code as six
  rounded boxes (full-radius circles in the mock; keep today's input behaviour, autofill, paste
  and focus management exactly), a black pill primary button. Any tagline stays today's text,
  on the gradient only if it is a headline and never a paragraph over it (§11.1: never behind
  body copy). Phone: the sheet fills the width minus 24 and sits lower in the window.
- **Onboarding:** the same background with the sheet; steps keep today's order and fields (First
  name and Surname boxes, handle with its availability, photo with crop, interests as round
  channel orbs, the optional "more" step); a step indicator drawn as short `spectrum` segments
  filling as steps complete (a progress moment).
- **404, unsubscribe, veil:** a card on `paper` with the spark and a black pill action.

### 12.5 Batch E: dialogs, menus and Settings
Screens and layers: the compose dialog (`/compose`, `/edit-post/[id]`), `ActionMenu` (sheets on a
phone, popovers on desktop), `ConfirmDialog`, `PickerModal`, `PopoverModal`, the avatar and image
croppers, the emoji picker's frame, the `@`/`#` suggestion list, the photo viewer chrome, and
`/settings/*` (profile, notifications, account, help). Mock-up: `compose.html`,
`phone-compose.html`, `shots/compose.png`.
- **Compose and edit-post dialogs:** a radius-24 sheet (680 wide, fills a phone) with the 6px
  `brand` frame (the page's one frame, over the dimmed page), the member's avatar, the channel
  pill, the text area, attachment previews at radius 16 with the crop frame, the pill toolbar
  (photo, video, poll, emoji, link) and a black Post pill; the suggestion list a radius-16
  popover with `pop` shadow, the first row selected on `brand-subtle`. Poll editor rows pills.
  Limits, drafts, leave-guard, uploads and encoding are unchanged.
- **Menus, confirm, picker, popover:** radius 16 (a phone sheet radius 24 at the top), `pop`
  shadow, rows 44px with a 16px-radius hover, destructive rows in `danger`; the confirm dialog's
  actions are pills with the primary black or `danger`.
- **Croppers, photo viewer, emoji frame:** radii and pill controls only; no behaviour change.
- **Settings:** the Settings list is a white card radius 24 at the left (240, rows 40px pills,
  the current row `brand-subtle` with `brand` text); each settings page is a heading row and
  cards of pill inputs and toggles (`Input` `md`, switches in `brand`), a black Save pill; the
  help page's links as rows in a card. Below `lg` the list is the first screen and each page
  pushes (today's behaviour).

### 12.6 Out of scope
`onli-admin` and `onli-creators` (their own task after the app), the server (except where a
batch's report names a missing datum), new copy, new features, and the profile wash's growth with
rank beyond §12.1.

### 12.7 Batch A: where it differs from §12.1 (2026-11-26)
Built in onli-app; the kit is unchanged. Seen in the running app at 1440x900, 1280x800, 1100x800
and 390x844 against `shots/profile.png` and `shots/phone.png`.
- **Shell.** `isFeedContext` (Home, a channel, a tag, All channels, Search, a post) replaces
  `isCommunityContext`: the orbs and the desk show there only. Every other route (a profile,
  Progress, Activity, Rewards, Your notes, Followers / Following, likes, reposts, votes) takes
  the shell's whole block, and `FEED_COLUMN` / `FLUSH_COLUMN` are 600 from `lg`, centred, so the
  column sits on the axis of the wordmark, Write and the dock. Activity and the likes, reposts
  and votes lists (batch B) therefore lose their orbs and desk now and centre at 600; Activity's
  `PageHeader` hairline still runs the block's full width until batch B redraws it. Home, a
  channel and a post measured unchanged (main column at the block's left + 116, 600 wide, the desk
  beside it).
- **Two-column pages** (`WIDE_COLUMN` + `PageAside`): the side column is the desk's place and
  width (340 after the gap), so the main column is 716 at 1440, not the mock's 740. `BatchAside`
  now uses the same `PageAside`, so the batch page's side cards grow from 300 to 340 and its main
  column narrows from 756 to 716.
- **Wash:** under the top bar, not behind it (the bar stays on the paper, §11.3); 168px, full
  page width. 2026-12-01: in the centred shell the wash is the pictures' band in the rank's colour
  from the window's top, behind the top bar too, going up with the page (onli-app
  docs/THREE-COLUMNS-2026-12-01.md, "Matching the pictures"). 2026-12-01, Himanshu: that band is
  the rank's ridges (brand-mockups/centred/ridges/): a yellow sky, then a wave-topped ridge for
  each rank from rank 2 up to the member's, each in its rank's colour fading down, the member's
  own in front; 240 to 490px tall. 2026-12-01, Himanshu, "Yes, everywhere": on the web the ridges
  are the wash at every width, behind the header, on both profiles and Your progress; a phone
  shows the art's left part at 720px wide. Native keeps the older wash below. Your own: the spectrum from Beginner's yellow to your rank's colour (a Beginner sees
  one yellow). Another member's (and a visitor's view): a flat `surface-sunken` grey fading to
  paper, with no ring and the rank pill as plain words. `PublicProfile.rank` is always sent
  ("A profile always shows the rank"), so the byline cutoff is not applied on a profile; that would
  need a server change. `/user/<your handle>` wears your own wash and ring.
- **Identity card:** the mock's ring is a spectrum arc; ours is the kit `Avatar rankStep` ring
  (§11.2, one rank colour, 2px). Name Garet 480 at 24 (22 on a phone). No "Batch 11" pill and no
  "Member since" on your own profile (the profile has no batch; today's own profile shows no
  joined date, another member's keeps "Joined"). The job title shows as plain words (the old "/ "
  device is gone). Counts are "{n} Followers", "{n} Following", "{n} Posts" in that order with
  today's capitalised labels. The actions (Edit profile, Replay onboarding for moderators, the
  gear) wrap under the name when the row is short; on a phone the mock shows only the gear.
- **Panes:** the toggle's counts are the kit `Segmented` count tags (blue until §16, quiet grey
  since), not the mock's plain
  "Posts 41". Certificates shows only when there are certificates. Below `xl` the side cards
  (streak, badges) are in the Progress pane, under the climb and before Working toward
  (2026-12-14; until then they came under the card and before the toggle, which put the tabs a
  long scroll down on a phone); the phone mock shows the climb first.
- **Standing pane:** `ClimbCard` (the desk's card, its chart at the column's inner width; no
  "Last 12 weeks", no month axis, no hint line: the chart is the ladder, §11.5, and there is no
  hint datum), then the ledger under today's title "Where it came from" (not the mock's "What
  moved you up", product wording), with today's labels, a glyph per action, the time, and no
  points; no "Times in IST" line.
- **Side cards:** `StreakCard` is the desk's (76px ring of the last seven days, not the mock's
  96px ring toward a month mark, which has no datum) with 12 weeks of `ActivityGraph` as 16px
  dots on today's heat ramp (`heat-1..4`, its top step black, not the mock's blue), no
  Less/More legend and no "Rest day spent on" line (no datum). Badges: earned ones are the
  badge's own `BadgeMedal` art on a white circle whose edge and glow are greys by rarity (§12.1),
  not the mock's lucide glyphs in rank colours; "Working toward" (today's string) holds the
  locked ones in a spectrum `Ring` with "{n} of {m}"; no "{n} earned" count. Newest certificate:
  the emblem, course, batch, date and number, then Add to LinkedIn profile (black) and Share on
  LinkedIn (ghost), whose links are read from its batch (`GET /api/batches/:slug`), since the
  profile's certificates carry none. Reward: the desk's card.
- **Another member's profile:** the same frame; their badges and the year of activity (round
  dots) are cards beside it from `xl`. `VerifiedCertificate` sits under the card, not above it, and
  a QR link opens on the Certificates pane.
- **Progress:** heading row "Your progress" from `lg`; from `xl` the Standing pane at the left
  and the ladder, streak (with the longest-streak line), badges and reward at the right; below
  `xl` climb, ladder, streak, badges, reward, then the ledger. The ladder card has no title (none
  today), Master at the top, markers in the rank colours, "You are here" as a black pill; the
  "{n} XP away" line is gone. Today's "{n} rewards ready / Tap to view your codes" card is the
  desk's reward card.
- **Rewards:** a card per reward with a black gift circle, the state `Tag` (blue "Ready", grey
  otherwise) and the code as the desk's dashed pill with a Copy pill; only Copy copies now (the
  whole code box used to).
- **Your notes:** `NoteMoment` is a black pill (no `[12:40]` brackets), so the class and bonus
  video pages (batch C) show the same pill, and `NoteRow` is a white card with 24px corners there
  too. The batch page's own black-pill copy of it is gone.
- **Follows:** `GroupedRow` (one white card of rows, 8px edge, rows rounded on hover) is shared,
  so the likes, reposts and votes lists already draw it; pushed screens keep `PageHeader back`
  below `lg` (the §12.0 round white back button is not drawn: `PageHeader` is every screen's and
  is left for a batch that changes them all).
- **Own profile below `lg`:** `PhoneBar` (the wordmark and Write, as Home's, per the phone mock)
  replaces `PageHeader` with its menu button and title; the menu stays on the Learn, Search and
  Activity hubs.

### 12.8 Batch B: where it differs from §12.2 (2026-11-26)
Built in onli-app; the kit is unchanged. Seen in the running app at 1440x900, 1280x800, 1100x800
and 390x844 against `shots/activity.png` and the Activity frame of `shots/phone.png`; the other
screens have no mock-up.
- **Data that does not exist, so nothing is drawn:** the like-milestone row's count `Ring` (the
  app's `NotificationDto` carries no milestone; the server works it out for pop-ups and emails
  only, so a like row reads as any other like row); the streak-at-risk row's action pill (today's
  row has none and opens Progress; adding "Post something" would be new copy and a new action);
  the "All 5" count on the filter; the mock's class-reminder row with "Open class" and its "That
  is everything from the last 30 days" end line (no such row type or copy); Search's Follow pills
  on member rows (`UserCard` from search has no `isFollowing`) and tag counts (the search sends
  bare tag strings); the tag page's post count (the tag feed sends none). All channels keeps
  today's line, "Join a channel to see it in your feed", rather than a count of the member's
  channels, and its pill keeps today's Join / Leave words (not "Joined").
- **Activity:** the sheet is 680 wide on the shell's axis, radius 24 (the mock's 28 is not a
  token), 8px in from a phone's edges, under `PhoneBar` below `lg` (the phone mock-up), so
  Activity's phone header loses the hamburger; the menu stays on Learn and Search. The filters are
  the kit's pill `Segmented` (one white track, a black thumb), not the mock's separate pills. Mark
  all as read is a 36px ghost pill with the double check, and today's notification-settings gear
  stays beside it. A member's own news keeps today's `IconTile` (blue for rank, badge, reward and
  streak, grey for course news, red for a removal) at 44px, with no kind glyph, rather than the
  mock's warn, blue-wash, badge-ring and black gift circles, which would be new colours for those
  rows. Every row keeps its ··· menu, Follow back and photo thumbnail. Unread is the round blue dot
  alone: the `brand-faint` row tint and the heavier sentence went, as the mock-up has neither. The
  quoted text is a `paper` bubble (radius 16) that stays `paper` when the row's hover fill
  arrives, so it blends into the hovered row (the mock turns it white). The push banner sits
  inside the sheet as a `paper` panel at radius 16.
- **Search:** from `lg` the heading, the 48px field and the scope scroll with the page (the
  heading row is in the page, as on every §12 screen); below `lg` the field and scope are pinned
  under the header. "Members", "Tags" and "Posts" are `PanelTitle` (Nib Pro 600 20) in their
  cards, Posts' over the paper.
- **All channels:** two cards to a row at every width (a phone's cards are 177 wide: the name is
  one line with an ellipsis, the description two). The card is a link with the press scale; Join
  / Leave sits over its top right, beside the link, not inside it.
- **Tag page:** only New exists, so no Top / New toggle; it keeps the floating Write below `lg`.
- **Post page:** a "Post" heading row from `lg` (the §12.0 pattern; there is no mock-up). The
  comments card holds "Comments", the top composer (from `md`), the locked note and the empty
  state. A comment's Edit and Delete stay words beside the two ghost pills; the comment's time
  keeps its clock glyph. Every comment field is a pill (`CommentInput`, 25px round) with today's
  white fill and `line-input` edge, since the kit's field box carries the edge and focus colour.
  The phone's comment bar is the pill field and the round send button, each on the `float`
  shadow, 14px over the safe area with no band behind them; it stays laid out under the scroll
  (not an overlay), which the keyboard lift and the Reply placement depend on.
- **Likes, reposts, votes:** the heading row from `lg`, `PageHeader back` below. A plain repost
  stays a card of its own between the quote cards (the list mixes rows and posts).
- **Dock:** `dockPlace` reads the route as §12.2 lists it, literally: your own followers lists,
  Progress and Settings mark Community. The glide is unchanged code; it could not be watched
  frame by frame in the hidden Browser pane (its transitions freeze), only its end positions.
- **`PageHeader`:** 60px below `lg` and 72 from it (was 57 / 65; `HEADER_HEIGHT`, which the
  lesson page reads). The title is 24/30 below `md` and 28/34 from it, by breakpoint rather than
  by measuring whether 28 fits. It keeps every prop; screens that still pass `back` from `lg`
  (the class and bonus-video pages, Settings, Learn's loading states) keep the round button
  until their batch. `PinnedBand` lost its scrolled hairline and its `scrolled` prop;
  `useScrolled` moved into `picker-modal.tsx`, its last user. `LinkRow` lost `band` and
  `accessibilityLabel`, and `MemberRow` `band`, with their last users; `MemberRow`'s `subtitle`
  became `choice` (the chip). `SearchField` is a pill everywhere, the notes search and the channel
  picker's included.

### 12.9 Batch C: where it differs from §12.3 (2026-11-26)
Built in onli-app; the kit is unchanged. Seen in the running app at 1440x900, 1280x800, 1100x800
and 390x844 against `shots/class.png` and the Class frame of `shots/phone.png`, on Batch 09's
classes. No class in the dev data has a recording and no bonus video exists, so the class page was
seen with its "recording appears here" card, and the player's controls on a post's video.
- **Data that does not exist, so nothing is drawn:** the class kicker "Week 3, class 2 of 4" and
  the meta line's mentor (mentors belong to the batch), length and "watched" fact (the title row
  shows the class's time, as today's header did); the homework's title, its "Submit animatic"
  action and its due date (homework is one text, shown as typed under a "Homework" kicker); the
  live card's "Live in 1 hour 40 minutes" pill, its "With Arjun Nair and Rahul Kulkarni" line and
  "The Join link opens 10 minutes before" (new copy; the card uses the desk's "Join opens when the
  class starts"); the week rows' watched and in-progress states and "12:40 of 33:10" (no watch
  datum); resource sizes for links (every dev resource is a link, so the rows read "Opens in your
  browser"); captions (no recording carries a track, so there is no captions button); the Learn
  hub's batch pill (`GET /api/products` sends no batch name).
- **Course-content folding:** gone, as it has no use here. There is no left side to fold since
  §11.10 removed the sidebar's fold, and the class page's own fold (the `lg` notes panel, its
  header toggle and its remembered state) went because §12.3 and the mock-up put the notes in the
  page beside the homework. The section's classes are the side column's `WeekClasses` instead.
- **Layout:** from `lg` the page sits in the shell's block (716 main column and the 340 side
  column after the gap at 1440, the mock's 740 and 340), still a contained screen with its own
  scroll: the breadcrumbs (the batch a link back to it), the player as wide as the column unless
  the window is too short, the title row with Previous / Next, then the class's description and
  admin note as a white card (the mock-up has none), then homework and notes side by side. Between
  `lg` and `xl` the live card comes under the title and the week and resources last. The side
  column is `PageAside` with a new `scrollHeight` (sticky in the page's own scroll). Its scrollbar
  is the page's, at the block's right edge, as today's class page had it; the mock-up's page
  scrolls the window. With no homework the notes card is framed and full width (the bonus page
  always).
- **Below `lg` the phone keeps today's behaviour:** `PageHeader back` with the title (the mock
  repeats it under the player), the stage sticking under it and About / Notes under the stage
  (now the pill `Segmented`), rather than the phone mock-up's one scroll, so the member still
  writes right under the video. About is Previous / Next, the live card, the details, the framed
  homework, the week and the resources; Notes is the notes card. A bonus video now has About
  too (the live card and its week); it still opens on Notes.
- **Notes card:** "Your notes" in Garet 480 with "{n} notes" and the "All your notes" glyph (the
  old panel's) at its right; the notes as rows (`NoteRow bare`: the black time pill beside the
  text, blue while the recording is there, edit and delete on hover) where the panel had cards and
  a "Playing now" word. The writing box stays the three-line notebook box with Cancel and "Save
  note" (Himanshu's 2026-10-15 decision), white on its `line-input` edge (the kit's field box
  carries its fill), not the mock's single-line pill on the paper; its moment is the mock's blue
  time pill (it said "At 12:40"). It is under the notes from `lg` and over them on a phone.
- **Live Join card:** the class itself when it is still to come with a join link, otherwise the
  batch's next such class within 14 days (the desk's `comingClasses`). **Behaviour change, as
  §12.3 asks:** Join is off until the join window (15 minutes before to 2 hours after the start),
  where the recording card's "Join the class" used to work whenever a link existed; that button
  is gone from the stage, and a past class still holding a link shows no card.
- **Previous / Next:** ghost pills 40 high named by their class from `md`, each at most 240 wide
  with the title cut short; on a phone "Previous" and "Next" as the phone mock-up.
- **Week card:** the section's own title over its classes (not the mock's "Week 3" with the
  section muted, since sections are free-titled: Batch 09 would read "Week 4  Week 3"). Rows are
  `ClassRow brief`: one line of title, the time only, the class on show on the paper.
- **Rows everywhere (`ClassRow`, `ResourceList`, so the batch page's road too):** the mock's
  status circles (black play for a recording, a blue dot on `brand-subtle` for a join link, an
  outlined calendar for a time to come, the paper for cancelled), no chevron; resources with a
  40px paper circle holding the file type or a glyph, a 1px `line` between rows, a trailing
  download, external-link or chevron glyph, under "Resources" in Garet 480 (was the small label).
- **Player:** with a mouse, the controls sit on the player's bottom edge, 16 in from the sides
  and 12 up, over a dark fade rising 112 from the bottom (`overlay`). Himanshu, 2026-12-12: they
  had floated in one rounded bar (`ink` at 60%, 24px corners, 16 in from the edges, where the
  mock has 22px), whose ground vanished over a tall video's black side bands, so the buttons
  looked lifted (onli-app docs/VIDEO-PLAYER.md). The order is back 10, play, forward 10, the
  time, then Write a note (full screen), the speed pill, picture in picture, mute, the volume
  bar (from 480 wide) and full screen, so the volume bar and picture in picture stay where the
  mock has only a volume glyph. The speed pill
  replaces the settings gear and opens the same speed panel. Note marks are 3 by 12 `brand`
  ticks across the track (the mock's are white dots over it). The poster's play is the white
  circle on every video, posts included. On touch the bottom bar is rounded 8px inside the edges,
  the middle play a white circle.
- **Learn hub:** a 600 column under the "Learn" heading row from `lg` (the phone keeps
  `PageHeader` with the menu); the cover is 8px inside the card with 16px corners (20 is not a
  radius token, and 16 is concentric with the card's 24 at that inset).
- **Dock:** `dockPlace` marks Profile on `/progress`, `/settings/…` and `/user/<you>/follows`
  (§12.8 had them on Community). Review fix: on a cold load of any place but Community (and
  after crossing `md`) the white pill was a 0-wide box at the dock's left edge, because a first
  0-wide measurement counted as placed and the real one then glided from it (frozen in a hidden
  window). Now a box needs a width (`pillBox`), the pill glides only on a change of place
  (`dockGlides`, both tested in `lib/shell.test.ts`), the current item draws its own white pill
  until its box is measured, and the items remount at `md` so they are measured there (since
  2026-12-14 `dockGlides` is `trackPlace`, §11.11). From `md`
  the geometry stays measured, since the items are as wide as their labels; on a phone it is
  `phoneDockCells`.
- **Removed with their last users:** `NotesPanel` and its fold, `readNotesPanelOpen` /
  `writeNotesPanelOpen` (the `notes-panel` key is no longer read), `PageHeader`'s `column`, the
  `VideoPlayer` gradient under the mouse bar and its settings gear. New: `lesson-blocks.tsx`
  (`LiveClass`, `WeekClasses`); `PageAside` gains `scrollHeight`, `ClassRow` `brief` and
  `current`, `NoteRow` / `NotesList` `bare`, `NoteMoment` `playing`, `VideoSlider` `progress` and
  `marks`, and the player chain (`LessonPlayer`, `PlaybackVideo`, `VideoPlayer`) `marks`.
- **Wording:** no visible string changed except the writing box's moment ("At 12:40" became
  "12:40") and the notes count ("{n} notes", the batch page's `notesCount`); the speed control's
  accessible name is "Playback speed, {rate}".

### 12.10 Batch D: where it differs from §12.4 (2026-11-26)
Built in onli-app, with the kit change below. Sign-in and the dead-link unsubscribe seen in a
headless Chrome with no session at 1440x900, 1024x700 and 500x900 against `shots/signin.png` (the
code step by rendering it locally, no code requested); onboarding and not found seen in the
running app at 1440x900 and 390x844 through Replay onboarding, the steps past "Tell us about you"
by rendering them locally (nothing was saved). Not seen: the handle, bio and "A bit more about
you" steps (read from the code; they are the same title, fields and footer), sign-in below 500
wide, the veil's error and the unsubscribe page's other states.
- **Kit:** `SpectrumLine`'s `vertical` became `angle` (CSS degrees, default 90; the course road
  passes 180, the first-run ground 160), since sign-in and onboarding both need the diagonal.
  `Skyline`, `skylineSvg`, `SKYLINE_ASPECT` and `SKYLINE_CUTS` went with their last user (the
  black hero), and `BrandArt` lost its `art` prop (the grid is all it draws; the Learn hub's
  coverless card is its user). No token changed.
- **Shared pieces (`brand-hero.tsx`):** `BrandHero` (the 160° spectrum over the whole window,
  fixed to it on the web so it also covers the page scroller's gutter, the all-black logo at the
  top left, the safe area's top padded inside so the gradient runs under a dark status bar),
  `SparkSheet` (white, radius 24, 32px in, the 150px spark standing 104px above its edge) and
  `SparkNotice` (a bare page's card). `Screen`'s web entrance became `useScreenEnter`, which
  `BrandHero` also calls, so both first-run screens fade up like every other screen (sign-in never
  did; onboarding did through `Screen`).
- **Sign-in, against the mock-up:** today's strings, not the mock's sample ("Welcome to Onli." and
  "Check your email" for "Sign in", today's body lines for the mock's "Code sent to ... It works
  for 10 minutes", "Resend code in {n}s" and "Use a different email" as two ghost text buttons for
  "Did not get it? Send a new code in 0:42"; the kicker "A familiar place. A fresh idea." from
  `lg`, and the footer "Learn. Share. Belong." and "Need a hand?" inside the sheet). The headline
  is today's "Learn AI. Grow together." (`display`, 48/54; the mock's 46/54) with today's one-line
  subline "Your AI learning community." (16/22) under it from `lg`: a short tagline, not a
  paragraph, but it is text on the gradient (§11.1), so it is flagged for review.
  The sheet is radius 24 and 32px in (the mock's 32 and 36/28), with no shadow and no drop shadow
  on the spark (§11.1 allows `float` and `pop` only). The field is the kit `Input` (radius 12,
  white on a `line-input` edge), not the mock's 48px paper pill with a check: inputs are `md` by
  §12.0 and change, if at all, with the kit in batch E. The code boxes are the mock's (56px paper
  circles, Nib Pro 600 24, the next one white with a 2px blue ring and caret), square at every
  width; the "000000" placeholder went. Phone: no mock-up; the headline at 36/40 under the logo
  and the sheet low in the window, the window's width less 24.
- **Onboarding, against the mock-up:** the mock-up draws onboarding on the paper as a two-column
  page (the form card beside the interests); §12.4 puts it on the sign-in ground in the one sheet,
  which is what is built, a step at a time in today's order (three intro slides, about, handle,
  bio, more, private, channels, the send-off). The sheet keeps one height (440 by at most 640
  from `lg`; the window less 24 and down to its bottom on a phone), the step scrolling inside and
  Back (ghost) and Next, Finish or Go to Onli (black pills) pinned at its foot, so the steps do not
  jump; a short step leaves white room. The step segments are nine 6px pills inside the sheet's
  top, each filling with the spectrum's colour at its place (the mock's black, blue and grey
  segments sit top right on the paper, where the spectrum's would vanish into the gradient); no
  visible "Step 2 of 3" (new copy; the progress bar's accessible name keeps it). The intro slides
  lost the black 4:3 hero: the spark over the sheet is their art. Titles Nib Pro 600 28. The photo
  is a 72px avatar and a ghost pill with today's "Add a photo" / "Change photo" (crop follows the
  pick as today), not the mock's "Profile photo" with Change and Crop. The handle has no live
  "Available": no such check exists (the server answers on save, as today). The channel step is
  orbs three to a row (64px circles on a `line` edge, the glyph at 28, picked ringed 2px in
  `brand` on `brand-subtle` with a blue tick at the top right, the name and two lines of the
  description under it); no member counts (the step's channels carry none) and no "Always on"
  (new copy): a permanent channel is ticked and not pressable, as today. The name preview strip is
  a `paper` panel inside the sheet.
- **Not found:** `SparkNotice` ("Page not found", today's line, and a black Back pill doing the
  header's Back) in the middle of the page; `PageHeader` is gone, so "Not found" is the tab's
  title only, and a phone has no header row. It sits in the shell as before.
- **Unsubscribe:** `SparkNotice` under the `ink-spark` logo at the top left, today's titles, lines
  and actions (Email settings, or Try again); the spinner while it posts.
- **Veil:** the error is `SparkNotice` with today's strings and Try again. The wait stays the
  bare spinner on the paper: it carries on `public/index.html`'s boot spinner, and a card there
  would flash on every cold load and every redirect.
- **Not changed:** the root `ErrorBoundary` ("Something went wrong") keeps its plain look; it is
  not in §12.4's list but would take `SparkNotice` as it is.

### 12.11 Batch E: where it differs from §12.5 (2026-11-26)
Built in onli-app, plus `ConfirmButton` as a pill in the kit (no token change). Seen in the running
app at 1440x900 and 1100x800 (the compose sheet empty, with text and the `@` list, with a poll; the
channel picker; the account menu; Settings' Notifications, Profile and Account) and 390x844 (the
compose screen, the Settings list, the phone menu, a post's options sheet), against
`shots/compose.png` and the Write frame of `phone-compose.html`. Nothing was posted, saved or
uploaded, so no attachment, link card, crop, file-rejected or removal dialog was seen; those were
read from the code.
- **Missing data or features, so nothing is drawn:** the toolbar's Link button (there is no link
  attachment: a link card comes from a URL in the text, as today) and the "{n} photo" count beside
  Publish (new copy; today's helper line stands there); the mock's inline crop frame under the
  photo with its 4:5 / 1:1 / 16:9 pill and Done (cropping stays the full-screen `ImageCropper`,
  opened by the tile's crop button, as PHOTO-CROP.md has it); the `@` list's "People" header (new
  copy); the edit-post sheet's channel pill (an edit cannot move the post, and showing its channel
  there would be a new display; the byline is the photo and name only).
- **Compose and edit post:** the desktop dialog is the sheet: 680 wide with the 6px `brand` frame
  inside its edge (the mock's 640 with the frame outside), radius 24, 64px from the top, the
  title (today's "New post", "Repost" or "Edit post", Nib Pro 600 at 20) with the round X at its
  right, the member's own photo (44, their rank's ring) and name, "Post to" and the channel as the
  composer card's `paper` pill under the name, the body as bare text (18/28 from `md`, 16/24 on a
  phone; it was a 14px bordered box), then the attachments, the error card and the footer under a
  1px line: Photo, Video and Poll as the kit's blue ghost pills (36) in a `paper` pill track, the
  helper line, and Publish or Save changes as a black pill (40). The toolbar keeps its labels
  ("Photo 2/4", "Preparing 40%", the video's progress fill), so it is not the mock's five round
  glyphs; the emoji smiley stays in the field's bottom right corner (the picker anchors to the
  field and returns the caret there), not in the toolbar. Below `lg` (and on native) the screen
  stays the full-screen page (`PageHeader back`, the action a black pill at its right: nothing may
  be pinned under a phone's keyboard), with the form as a framed white card on the paper; it is
  not the mock's bottom sheet. Attachments are radius 16 tiles sharing the row (one photo or the
  video 240 tall, two 180, more 120) with round 32px crop and remove buttons, not 84px squares. The
  poll editor is a `paper` panel at radius 16 with its choices as pill fields and its length as
  the pill `Segmented`. The link card's loading row is a `paper` panel.
- **Suggestion list:** radius 16 on `pop`, rows rounded at 16 inside a 4px edge, the active row
  (the first by default) `brand-subtle`; avatars without rings and the rank as text, as §11.1
  asks (the mock rings every member). Its 288 width and 44px rows are the composer-suggestion
  spec's, not the mock's 340 and 52.
- **Menus and dialogs:** `ActionMenu` rows are 44px with a 16px-radius hover, the line between
  sections inset 16px, and `MenuAction` gains `danger` (Delete post, Delete comment, a note's
  Delete in its phone menu); the phone sheet is radius 24 at its top on `pop`, with no top
  hairline. `Dialog`s are radius 16 (the questions: confirm, the picker, file rejected, removal,
  the batch page's two), the compose sheet 24. `ConfirmDialog`'s answer is the black pill, or
  the kit's `danger` pill (the light red one) where it destroys. The picker's chosen row is
  `brand-subtle` with a blue tick (it was black), its X the 40px round button.
- **Croppers, photo viewer, emoji frame:** the photo viewer's and cropper's glyph buttons are
  round with a white wash; the cropper's Cancel is a pill and Apply the blue pill at 36; the
  viewer's thumbnails radius 12; the emoji picker's search is a pill.
- **Phone menu (`MenuHost`):** its panel's right corners are radius 24 and its rows are the
  Settings list's pills (40px, current on `brand-subtle`); the "Soon" rows stay, as today.
- **Settings:** the list is a white card (radius 24, 240 wide on the wordmark's axis, 24px under
  the bar) with "Settings" as its card title and rows 40px pills (current `brand-subtle`, `brand`
  label and glyph); the old 7px square and its gutter are gone. Each page from `lg` opens with the
  heading row (no back button; below `lg` `PageHeader back` as today), its rows in white cards
  with a 1px line inset between rows (`SettingsCard`); the section labels stay above the cards as
  today ("Sign-in" and "Where you're signed in" keep their two styles). The Profile page (titled "Profile", not "Edit
  profile"; the pill that opens it is still "Edit profile") is two cards
  (the profile, then "Just between us" under a `PanelTitle`) and a black Save profile pill. Inputs
  stay the kit `Input` (`md`, radius 12): the spec's "pill inputs" and "`Input` `md`" disagree, and
  §12.0 makes inputs `md`. Switches were already `brand`.
- **Crash screen:** `ErrorBoundary` is `SparkNotice` with today's strings, centred on the paper
  as the veil's error is.
- **Removed:** `PageHeader`'s `close` (its one user, the dialog, has its own header now) and the
  Settings list's offset panel. New: `settings-screen.tsx` (`SettingsScreen`, `SettingsCard`),
  `GrowingInput bare`, `PostEditor action`, `MenuAction.danger`.

## 13. The climb, second pass (2026-11-26)

Himanshu used the rolled-out app and found: hovers that change a white row to the page's own grey
(a "hole" in the card), a large unused top bar, no way to reach Events, Members and the app
links, and no banner carousel. The designs are approved: **`brand-mockups/climb-next/`**
(`hover.html`, `topbar*.html`, `topbar-phone.html`, `carousel*.html`, `events.html`,
`members.html`, `index.html`, `climb-next.css`, `shots/*.png`; view the PNGs). Where this
section and the mock-up disagree, this section wins. Rules of §0 and §12.0 hold (no uppercase, no
"·", Garet 400/440/480, copy unchanged unless said, no XP numbers, own-rank ring only).
Four steps, each seen on screen before the next.

### 13.1 Hover and press (kit and app)
Cause: `surface-hover` is black at 5%, which on white is #F2F2F2 = the page ground #F2F2F3, and
about 30 places use `hover:opacity-70/80`, which makes a control look disabled. Rule: a hover
ADDS (a tint of the brand, an edge, a lift); nothing fades; every state reads on white AND on
paper. The values are the table at the bottom of `hover.html` (recommended **option 1**: a
`brand-subtle` #EBF2FE wash on rows inside white cards, the label staying `ink`, the glyph turning
`brand`).
- **Tokens:** redefine `surface-hover` (rows in cards: the pale blue wash) and `surface-press`
  (one step deeper), add what the table names (for example a paper-ground hover disc, the lift
  shadow, the focus ring colours on blue and on ink) and delete a token if nothing uses it.
  Existing tokens that change are listed in the table; follow it.
- **Applies to** (every item in `hover.html`, rest and hover): rows in white cards (people,
  notifications, class rows, settings list, menu and popover rows), link cards (course, channel,
  event: lift; post cards: a 1px edge), the orbs, the dock items (white wash on black, selected
  unchanged), black, blue, ghost and danger pills, round icon buttons on paper and on a card,
  chips and filter pills, the Top/New and other pill toggles, text links, photo thumbnails, the
  batch roadmap rows, the comment Like and Reply pills; focus-visible rings (2px Club Blue, white
  on blue, light blue on ink); press = one step deeper and scale .97.
- **Remove every `hover:opacity-*`** (kit and app) and replace with the system. Touch devices
  have no hover: keep press feedback only. The hover must work through the shared components, so
  the sweep is in the kit first (`Button`, `IconButton`, `ListRow`, `Chip`, `Segmented`, `Card`),
  then the app's own pressables.
- Docs: `COMPONENTS.md` (a "Hover and press" section with the table), `TOKENS.md`
  (generated). Expo needs `-c`.

### 13.2 Top bar with search and bell, and the dock
Mock-up: `topbar.html`, `topbar-search.html`, `topbar-bell.html`, `topbar-dock.html`,
`topbar-events.html`, `topbar-phone.html` (`shots/topbar*.png`).
- **Desktop top bar (from `lg`):** as built plus a pill **search field** centred on the block's
  axis (440 wide at `xl` and up, 280 at `lg` to `xl`; white, 1px `line` edge, 40px, search glyph,
  placeholder "Search posts and members...", a "/" hint chip), and the **bell** (round 40px
  `IconButton` with the unread count badge, the kit `CountBadge`) just left of the gear, then the
  gear and Write. Below `lg` (tablet) and on phones the field collapses to a round search button.
- **Search behaviour:** `/` focuses the field when no input has focus; typing (debounced 250ms,
  two characters or more) shows a dropdown (440 wide, radius 24, `pop`): **Members** (up to 3),
  **Posts** (up to 2, one-line excerpt with the channel glyph), **Tags** (chips), and a ghost
  pill "See all results for '<q>'". Matches in bold 480, not coloured. Arrow keys move, Enter
  opens the highlighted row or the full results, Esc and an outside click close, a route change
  closes. It uses the existing search endpoints and the Search screen (`/search?q=` if the screen
  supports it; otherwise add the param, behaviour only). No new copy except what the mock shows.
- **Bell panel (desktop):** a click opens the Activity panel under the bell (400 wide, radius 24,
  `pop`, up to 560 tall, scrolling inside): heading row "Activity" with "Mark all as read", the
  All / Unread / Mentions pill toggle, day headers, the same rows as the Activity page
  (`ActivityList` rows; it lost its panel mode in §12.2: bring a panel presentation back by
  reusing the rows, not duplicating them), and a sticky "See all activity" pill to
  `/notifications`. It closes like the search dropdown. The bell's badge, read states, counts,
  push banner behaviour and the Activity page stay as today. On phones the bell opens the Activity
  page.
- **Dock items** become data, not code: `Community`, `Learn`, `Profile` always; `Events` and
  `Members` appear only when the feature exists (a flag per item in one place, both off today);
  the three-place dock is what ships now and grows to five when they do. `Search` and `Activity`
  leave the dock at every width. On `/search` and `/notifications` no dock item is current (the
  field and the bell are the places): the pill is hidden, with no 0-wide glitch (§12.9). Keep
  everything else about the dock (§11.3, §11.11, the glide, the layering fix, route-based
  current item, `tabBarShown`, clearance). The Events item carries a small blue dot when an event
  is live or coming this week (wired when events exist; not drawn now).
- **Phone header (Home and the other screens that show `PhoneBar`):** wordmark, a round search
  button (opens `/search`), the bell with its count (opens `/notifications`), Write; it fits in
  390. The phone dock is the same items as desktop (three now).
- The tab navigator's five screens and routes do not change (deep links keep working): only what
  the dock and bar show changes. Docs: `ARCHITECTURE.md` (shell, dock, bar), `MOTION.md` (panel
  and dropdown open/close: the same 160ms fade and 6px rise as menus, reduced motion = instant).

### 13.3 The banner carousel
Mock-up: `carousel.html`, `carousel-sheet.html`, `carousel-phone.html` (`shots/carousel*.png`).
It replaces `HighlightChips` on **Home only**, directly under the composer (the composer stays
the page's one blue-framed object). A card of radius 24, about 188px tall (600 wide in the feed
column; the window minus 24 on a phone), turning through slides.
- **Slide kinds** (headline Nib Pro 600 28, 24 on phone; one body line Garet 400 15/22; one pill
  action): **announcement** (the newest posts a Team account has pinned in a channel the member
  has joined, at most two; Club Blue plane with the 3D spark and a dither corner; action "Read the
  post" opens the post), **continue your course**, **next live class** (Join disabled until the
  join window, as the desk's), **reward ready**, **certificate**, and the designed-ahead **event
  under way** and **event this week** (draw nothing until events exist; keep the slide kinds in
  the union so adding them is small). On `xl` and up the desk already shows Up next and Reward
  ready, so the carousel omits those two kinds there; below `xl` it shows every kind that has
  data. A kind with no data is absent; with no slides the carousel is not drawn.
- **Behaviour:** autoplay every 6s; pauses on hover, on keyboard focus (`:focus-visible` only,
  as §9's fixed bug), when the tab is hidden, and never runs under reduced motion; a visible
  pause/play pill; pill indicators (the current elongated, a 3px `spectrum` bar filling inside
  it as the 6s pass); round prev/next buttons that show on hover on desktop; swipe on touch;
  each slide an `accessibilityRole` group with "n of N" labels and live-region off while
  autoplaying. The slide order, windows and strings come from `highlights.ts` (its tests stay,
  extended for `announcement`); the rotation machinery was removed in §11.6 and is rebuilt here,
  with its own tests (pure timing/selection functions).
- **Data:** continue, next class, reward and certificate use today's queries. **Announcement
  needs a server addition**: `GET /api/feed/pinned` returns up to 3 posts that are pinned in a
  channel the member has joined, authored by a Team account (a panel role other than a mentor,
  the `userLabel` rule), visible to the member, newest pin first, as the same `PostDto`s the
  feeds return (additive, no schema change; tests with `app.inject`; docs in
  `onli-server/docs/CHANNELS.md`). Himanshu's note: pins happen in the admin panel by moderators,
  so there is no new admin work now. If the endpoint needs a schema change, stop and report.
- Docs: `ARCHITECTURE.md`, `MOTION.md`, §9 and §11.6 notes superseded here.

### 13.4 Club doors: Events and Members
Both doors are open: Members since 2026-11-27, Events since 2026-12-15 (onli-server/docs/EVENTS-2026-12-15.md).
The designed Events and Members pages
(`events.html`, `members.html`, `events-members-phone.html`) were the first target for them:
heading row, Upcoming / Past toggle, event cards with Register pills, a live card with Join;
Members with a 48px pill search, All / Mentors / Following, one card of rows with Follow pills.
Their dock items come from §13.2's flags. The app links (iOS and Android) wait for the store
listings: the gear menu gets an "Get the app" row then.

### 13.5 Acceptance
As §11.9 and §12.0, plus: hover and press states match `hover.html` for every item listed in
13.1 (measure computed backgrounds on hover through `javascript_tool` by dispatching pointer
events or `:hover` emulation; list what could not be checked); no `hover:opacity` remains
(`grep`); the search dropdown and the bell panel open, close (Esc, outside click, route change)
and never leave the page's layout or the dock's layering wrong; the bar's field and the dock sit
on the same centre axis at 1440, 1280, 1100; the carousel autoplays, pauses and swipes; the
announcement slide shows the pinned Team post in the dev data; `/search` and `/notifications`
show no dock pill and no glitch on a cold load; kit, app, admin and server checks green.

### 13.6 Step 1: where it differs from §13.1 (2026-11-26)
The system is COMPONENTS.md → Hover and press (the table, the recipes in `src/native/recipes.ts`,
exported from `@onli/ui`). Against `hover.html`:
- **Values reuse the kit's ramp where the table's differs by a hair:** the blue pill's hover is
  `brand-strong` `#0050CF` (table `#004FCC`) and its press `brand-deep` `#0044B0` (table's new
  `brand-press` `#0046B8`, not added); `line-hover` is grey-400 `#C4C4CA` (table `#C4C4CC`); the
  danger pill uses the kit's `danger` `#D92B20` for its label and hover edge (the mock's
  `#B42318` is the kit's `danger-strong`) and `danger-subtle` `#FCE9E7` under the pointer (table
  `#FEF0EE`); `danger-edge` and `danger-press` are the table's. `surface-hover` is the table's
  `#EBF2FE`, its own value: the kit's `brand-subtle` stays `#E6EEFD`, so a selected sidebar row and
  a hovered one beside it differ by their label's colour more than by their fill.
- **No `paper-hover` token:** its value is white, which is `surface`; the paper-ground disc is the
  `PAPER` recipe (`bg-surface` on a `line` edge, resting on a transparent border).
- **Shadows** `hover`, `pill-ink`, `pill-brand` and `none` were added; the pill shadows cannot be
  named `ink` or `brand`, because Tailwind also compiles `shadow-<colour>` as the shadow-colour
  utility, which turned the shadow solid.
- **Edges are inset rings** (`ring-1 ring-inset`), not borders, so a hovered card or field never
  moves; on native the ring does not draw, and those cards keep no press edge there.
- **`surface-solid-hover`/`-press` stay**: onli-admin and the panel kit still use them (the member
  app no longer does). `surface-sunken-hover`/`-press` are deleted.
- **The panels change too:** `surface-hover`/`surface-press` are read by the panel kit,
  onli-admin and onli-creators (menu rows, list rows, icon buttons), so their hovers turn from a
  5% black wash to the pale blue wash. Not edited there, not seen on screen.
- **Comment Like** stays a ghost pill beside the Reply ghost pill (the ghost pill's hover, the
  edge turning ink), not the mock's borderless wash; a post's Like, Comment and Repost take the
  wash with blue glyph and count as drawn.
- **Kinds the table has no row for:** a danger row in a menu lights in `danger-subtle`; avatar
  links (a byline's photo, a notification's faces, Change photo's avatar) and the wordmark take
  the press dip only; the Continue card's poster, which has no picture, grows its play disc 6%;
  the photo viewer's other thumbnails keep their resting dim and gain a white edge under the
  pointer; buttons on a photo or on black (compose's tile buttons, viewer, player, cropper) take a
  white wash or a solid scrim and the `focus-on-ink` ring; the floating Write button (phones only)
  is unchanged; the activity graph's day cells have no hover.
- **Glyph and label colour** comes from `isHovered(state)` in a children function (lucide glyphs
  take colour as a prop); where the pressable is a sibling of what changes (a notification row's
  preview, the dock, a like) it is `onHoverIn`/`onHoverOut` state. A row's glyph stays lit while
  pressed on touch too.
- **Not drawn:** a class row's status mark does not turn its disc white on hover (it is a status,
  not a glyph); a people row's glyph rule has nothing to act on (they lead with an avatar).
- **Selected is a step deeper than hover** (review, 2026-11-26): a current Settings row on
  `brand-subtle` and a hovered one on `#EBF2FE` looked the same. Every selected or current state
  drawn as a wash (the Settings list and phone menu, the channel picker's chosen row, the class on
  show, the current orb, an onboarding channel picked) is now `SELECTED`: `surface-press` `#DCE8FD`
  with its label in `brand-strong` at 480 and its glyph in `brand`, and no hover of its own; an
  orb keeps its ring. `brand-subtle` stays for tonal fills that are not a selection. The
  suggestion list's highlighted option (keyboard or pointer, a cursor rather than a selection)
  keeps `brand-subtle`.
- Disabled: `Button` takes the paper fill and a muted label, `IconButton` a faint glyph (a
  `primary` one the paper fill), a poll's choices mute while a vote is on its way, an unavailable
  resource is muted; none fades.

### 13.7 Step 2: where it differs from §13.2 (2026-11-26)
Built in onli-app; the kit is unchanged. Measured in the running app: at 1440, 1280 and 1100 the
field's centre, the shell's (wordmark to Write) and the dock's are the same to the pixel, and
`elementFromPoint` finds the field, the bell, Write and each dock item at their centres; at 390 and
360 the phone header fits with no sideways scroll; a cold load of `/search` and `/notifications`
draws no white pill (0 wide, opacity 0) and selects no item, and leaving either for Learn places
Learn's pill with no transition.
- **Data, so drawn smaller:** the members' second line is their `@handle` (today's member-row
  line), not the mock's matched bio snippet ("Teaches Seeds..."), which no endpoint sends; members
  carry no follow state and tags no counts (as §12.8). One call feeds the dropdown,
  `/api/search?type=all&limit=2`: its posts (2), and the server's own five members and five tags
  (the dropdown shows 3 members and up to 5 tags, wrapping). A post with no words (a plain repost,
  photos alone) is left out of Posts. The server matches posts by full-text search, so a short
  query such as "ar" finds members but often no post. A post's line starts at its first word, so
  a match further in can fall past the ellipsis and show no bold (the mock's samples match early).
  Seen: members with the Team pill, posts, the #claude tag chip, See all. Not seen: the bell's
  count (no unread rows on the dev account), so its badge was read from the code.
- **Dock:** the Activity count pill in the dock is gone with its place (the bell carries it). The
  Events dot is not built (review, 2026-11-26: it waits for events, as §13.2 says). With no current place on a phone the cells share the dock's width
  evenly (77 or 78 each at 390), so the dock does not narrow on Search and Activity (the mock-up
  draws no such state). From `lg` the dock is now centred in the page's width (the window less
  the page scroller's 11px scrollbar), not the window's: before this it sat 5.5px right of the
  shell's axis, which the field made visible. Three places are about 385 wide at 1440 (the
  mock's fallback is "about 400").
- **Field:** 40px with a 1px inset `line` ring (2px `brand` and a blue glyph while focused), the
  "/" chip reading "Esc" while the field has focus (the mock shows Esc only with text in it); at
  280 (`lg` to `xl`) the placeholder is cut short after "members". The bar's three parts are
  24px apart, but from `lg` to `xl` the right group (bell, gear, Write) is 3px wider than its
  share, so the gap before the bell measures 21. The dropdown is 440 wide at every width,
  centred under the field (under the 280 field it overhangs both ends by 80). A highlighted row
  takes the row's hover wash; a highlighted chip or the "See all" pill takes the ghost pill's ink
  edge. Choosing anything clears the field; Esc closes and leaves the field with its text.
- **Panel:** no settings gear and no push banner in it (the mock has neither; both stay on the
  page, and every row's menu keeps Notification settings); Mark all as read is the 28px ghost pill
  (the mock's 32); the day headings are Garet 480 at 13 muted (`.day`), not the page's Nib Pro.
  The panel keeps `PopoverModal`'s 1px `line` edge and the kit's `pop` shadow, not the mock's
  shadow with its 5% hairline. It opens 8px under the bar's controls (top 56) and stops 108px
  above the window's bottom, so it never reaches the dock. The open bell is the kit's `outline`
  `IconButton` (white on a `line` edge), the mock's `.open`. Mark all as read was not pressed (it
  would change read states on the dev account); it is the page's own handler.
- **Motion:** as built the dropdown and the panel's content fade in rising 6px over 160ms and the
  dropdown closes at once. That passage once said the menus ride `Modal`'s 300ms fade and named
  `POP_ENTER`; neither holds now: each kind of pop-up comes and goes one way, on the motion tokens,
  in place of `Modal`'s fade, and `POP_ENTER` is gone (onli-app/docs/MOTION.md).
- **Phone header:** `PhoneBar` (Home, your profile, Activity) is the wordmark, the round search
  button, the bell with its count and Write, gaps of 2 and 4 as `.ph .top-r`; on the Activity page
  the bell leads to the page it is on (the mock's phone Activity has a back button and its title
  instead of the bar; not built, the page keeps today's header).
- **Search screen:** takes `?q=` (behaviour only) and submits it on All whenever the param changes;
  opening "See all" twice for the same query leaves the URL unchanged, so a query the member has
  since edited on the screen is not put back. From `lg` the screen has no field of its own: the
  top bar's field drives it (`useSearchQuery`), and only below `lg` does the page pin its field
  under the header. The hub's `tabPress` reset (pressing Search while on it) is kept
  but no dock item emits it any more.

### 13.8 Step 3: where it differs from §13.3 (2026-11-26)
Built in onli-app (`Highlights` in `src/components/highlights.tsx`, the slides in
`highlight-slide.tsx`, the turning rules in `src/lib/carousel.ts`, the selection in
`src/lib/highlights.ts`, both tested) with one kit change, `Ring onColor` (a white 26% track for a
ring on a photo or a colour). Measured in the running app: at 1440x900 the card is 600x188, 12px
under the composer (y 292), the first post starts at y 492, well above the fold; 1280 and 1100 the
same card; 336x200 at 360 and 366x200 at 390 (the window less 24); no sideways scroll at any of
them; the desk and the dock unchanged around it.
- **Order:** announcements first (at most two), then §9's order (the course, the next class, the
  reward, the certificate, a class within 48 hours before the course). The mock-up's rule puts the
  event kinds between them; they join the `Slide` union when events exist (review, 2026-11-26:
  the empty kinds came out).
- **Announcement:** the post's first line is the headline (cut short with an ellipsis on one line,
  two on a phone) and the rest of the post, joined onto one line, the body; a one-line post has no
  body. "A second paragraph or more text" was read as "anything after the first line": a single
  long line is cut at the headline's end with no body line, since where it is cut depends on the
  font and the width. A pin with no words (photos alone) is left out and the next pin taken. The
  kicker is "Pinned by {author} in {channel}" with the megaphone. `usePinnedAnnouncements` is
  `["announcements"]`, 60 s stale, signed-in members only, and is refetched with every other list
  a post shows in (create, edit, delete, pin) and on joining or leaving a channel.
- **Continue your course:** the batch page's own Continue words, no new copy: the kicker
  "Continue, Week {n}" (or "Start here, Week {n}"), the class's title as the headline, the
  course's title as the body, and "Continue from {m:ss}" or "Start class" opening the class;
  the `Ring` is how much of that class's recording this device played (the player's saved place,
  as on the batch page), so it is empty until a recording has been watched. The mock-up's
  "12:40 of 33:10 watched." line is not drawn (new copy, and the place is per device). Before the
  batch loads, or when it has no class to open, the slide is "Keep learning", the course and its
  description, and "Continue" to the batch. The batch page and the slide share `continuePoint`
  (`src/lib/course.ts`); on the batch page a last-opened class that was cancelled since now offers
  "Start here" with no saved place, where it said "Continue" with the cancelled class's place.
  The photo is the mock's (`assets/brand/ph-glow.jpg`, already in the app), not the course's.
- **Next class:** kicker "Next class" (a calendar glyph), not the mock's "Live class in 1 hour 40
  minutes" with its pulse; the body is the class's IST time. The art is the class's day in a 72px
  paper circle (the mock's event date disc), not the mentor's photo, since a class has no mentor
  of its own (§11.10). "Join" is the kit's disabled pill (the paper fill, muted label) on black,
  not the mock's 12% white, until the join window opens, with "Join opens when the class starts"
  (the desk's words) beside it from `md`; a class with no join link offers "View class".
- **Reward ready and Certificate:** §9's words ("Expires {date}", "View reward" to `/rewards`;
  the course's title, "View certificate" to its batch page), not the mock's "Code MAKER15. Use it
  before..." line, "View code" and "Download". The reward's art is the app icon's art
  (`assets/brand/star-icon.png`, the mock's `onli-star-icon-256.png`) as a tilted rounded square,
  the certificate's the mock's seal (`assets/brand/stamp.svg`, its Illustrator metadata and
  stylesheet stripped to plain fills so native can draw it).
- **Brand art:** the kit has no dither any more (`Dither` went in §11.10) and `BrandArt` is the
  curved grid, so the announcement's dither corner is the mock-up's own file
  (`assets/brand/dither-left-white.svg`) through `BrandImage`, flipped at half opacity, with the
  mock's mask on the web only; the spark is `BrandImage spark`. The spark's drop shadow and the
  reward square's shadow are web only.
- **Words never run under the art** (review, 2026-11-26): each slide knows how far its art reaches
  in from the right, and the kicker and headline (and the body from `md`) stop 12px short of it,
  so the desktop announcement's headline ends at 402px rather than the mock's 460, where it ran
  under the spark. On a phone the spark (88px, the mock's 96) sits beside the headline, 36px
  down, not at the top, so the kicker keeps the channel's name instead of being cut short under it.
- **Art missing in review, cause:** the reviewer's load came while the dev server was refusing
  connections, so the requests for the spark, the dither and the course photo failed
  (`ERR_CONNECTION_REFUSED` in the pane's network log), and expo-image drops an image whose load
  failed and never retries it. A reload with the server up draws all of them; nothing in the
  code skipped them.
- **Controls:** as the mock-up: pills 8px (6 on a phone), the current 32 (26) in ink or white with
  the 3px spectrum bar; previous and next 40px discs
  20px over the card's edges, shown under a mouse or with focus inside, on fine pointers from `md`.
  Under reduced motion the bar is full. Pause was a 28px pill (a 32px disc on a phone) until
  2026-12-14, when Himanshu removed it: each slide already holds long enough. One slide draws no controls. The indicators are a tablist ("Show {n} of {N}"), the
  slides groups "{n} of {N}" (not the mock's "{n} of {N}: {kind}"), the arrows "Previous highlight" / "Next highlight", as the mock-up names them.
  The arrow keys turn it while focus is inside, as the mock-up's script does.
- **Holds:** a finger down on it also holds it, and so does Home not being the screen in front
  (a pushed post page, another tab), besides the tab or app being in the background.
- **Motion:** the track slides in 260ms (`drawer`, in-out), not the mock's 550ms (the app's motion
  rule is 300ms at most); the indicator's width and the bar's are the two width animations
  (docs/MOTION.md).
- **Seen with stand-in data:** the dev data has no pinned Team post in a joined channel, no
  scheduled class and no certificate from the last 14 days, so those slides were seen through
  `window.fetch` overrides in the Browser pane only (nothing written): `/api/feed/pinned`
  answered with copies of two real Team posts from `/api/feed` and one photo-only post marked
  pinned, and `/api/batches/<slug>` with the real batch with one class moved to three hours
  ahead with a join link and its certificate dated yesterday. The course and reward slides are
  real data.
- **Checked by driving it, not watching it** (the pane is hidden, so CSS animations and
  transitions stand still): the slide turned at 6 s intervals by itself; a mouse over it held it
  (`aria-live` polite, the bar's animation paused) and leaving resumed it; a Tab into the Pause
  pill held it (`:focus-visible`) while two mouse clicks on Pause and Play then moving away did
  not, with the pill still focused; a hidden document held it and a visible one resumed it; on a
  touch phone a 120px swipe followed the finger and turned the slide and a short slow one settled
  back. Reduced motion was not switched on in the pane; its rule is in `autoplays`' tests.

## 14. Members page and leaderboard (2026-11-27)

Decisions by Himanshu: a leaderboard of the members with the highest ranks and streaks, in full on
the Members page and as a top-5 subset in the desk (right-hand column); everyone is listed (no
opt-out) except Team accounts, mentors and shadowbanned members; both windows (All time and This
month); the desk shows This month; rank NAMES are shown, never XP totals; streak and active-day
counts are shown as numbers. It reverses the "no leaderboards" rule (`onli-server/docs/PROGRESSION.md`,
`onli-app/CLAUDE.md`). Events stay out of this work (no Events dock item, orb or slide).
**Visual source of truth** (open the PNGs): `brand-mockups/climb-next/shots/leaderboard.png`,
`leaderboard-streaks.png`, `leaderboard-month.png`, `leaderboard-streaks-month.png`,
`top-members-desk.png`, `top-members-desk-scrolled.png`, `top-members-states.png`,
`leaderboard-phone-full.png` and their HTML/CSS (`climb-next.css`); the earlier `members.html` is the
directory part. Where this section and the mock-up disagree, this section wins. Rules of §0, §11,
§12.0, §13 hold (hover recipes from `@onli/ui`, no uppercase, no "·", Garet 400/440/480, own-rank
ring only, copy as in the mock where the mock adds UI).

### 14.1 Decisions that refine the mock-up
- On This month the board toggle reads **Climbed most | Most active days** (the monthly ranks and
  streaks boards); on All time it reads Highest ranks | Longest streaks, as in the mock-up. Changing
  the window renames the two options; the selected side (ranks or streaks) is kept.
- **The viewer's own place:** a member who joined less than 30 days ago sees "New this month" instead
  of a place number on their "You" row (never "212th"); the server returns `me.isNew`.
- **Ties** share a place (1, 2, 2, 4) and are listed by earliest joined.
- **Who is listed** (server rule, both boards): an active, onboarded member with `role = 'member'`
  (no mentor, CSM, moderator or admin: the `userLabel === "team"` and mentor rules), not
  shadowbanned, not deleted. A board lists only members with something to show: streaks need at least
  1 day, Climbed most needs progress this month.
- **No XP anywhere** in a response or on screen. Order is derived from XP server-side; the response
  carries rank names, `place`, streak or active-day counts and `movedUp` only.

### 14.2 Server contract (build in `onli-server`; the app builds against it in parallel)
`GET /api/leaderboard?board=ranks|streaks&window=all|month&limit=<1..50, default 10>` (member
session required, as `/api/feed`):
```
{ board, window,
  items: [ { place: number,                       // ties share a place
             user: <the FollowCard: the UserCard the feeds use (id, name, handle, avatar, rank (name), label...) + isFollowing>,
             metric: { kind: "rank", rank: string, movedUp: boolean }     // ranks board, both windows
                   | { kind: "streak", days: number }                     // streaks, All time: current streak
                   | { kind: "active", days: number } } ],                // streaks, This month: active days
  me: { place: number | null, isNew: boolean, listed: boolean,
        metric: <same shapes> } | null }          // null when the viewer is not eligible (staff, mentor, shadowbanned: never reveal why)
```
- `ranks/all`: order by XP desc (rank, then progress within it), then `created_at` asc. Shows the
  current rank name. `movedUp` false.
- `ranks/month`: order by progress earned in the IST calendar month (positive and negative ledger rows
  net, including reversals), only members with a positive net; shows the current rank name;
  `movedUp` true when the member's rank at the start of the month (current XP minus the month's net)
  is lower than now.
- `streaks/all`: the live streak in days (`liveStreak`, never the stale column), at least 1.
- `streaks/month`: distinct active days in the IST month: days with a qualifying action (the same
  definition the streak and the activity grid use; reuse it, do not invent one), at least 1.
- `me.place` is the viewer's place by the same ordering (null when `isNew` or not listed on that
  board, `listed` false when they have nothing to show on the board); `me.metric` always present when
  eligible so the client can draw the "You" row.
- A cache of a few minutes per (board, window) is fine (the user base is small); a viewer's `me` is
  computed from the same snapshot. Never expose the shadowban state. Tests with `app.inject`.
  Docs: a new `onli-server/docs/LEADERBOARD-2026-11-27.md`, `PROGRESSION.md` (replace the
  privacy-grounds paragraph with the reversal and what is shown), `ARCHITECTURE.md` route list.
`GET /api/members?filter=all|mentors|following&q=<text>&limit=<1..50, default 20>&cursor=<opaque>`
(directory, member session required): `{ items: [ UserCard + { isFollowing: boolean } ], nextCursor,
total }`, active onboarded members (mentors and Team included, with their label), sorted by name then
id with a keyset cursor (`lib/cursor.ts` conventions), `q` a case-insensitive match on name or handle
(reuse the search module's member matching if it has one), `following` the viewer's follows.
`total` is the count of everyone in the filter. If the leaderboard or directory needs a schema
change or a migration, STOP and report.

### 14.3 App (build in `onli-app`; kit only if two or more screens need a piece)
- **Route** `/members` (a screen in the tab group like `/channels`; add it to the member routes, the
  shell's route predicates and `isFeedContext`-style helpers as needed: the page uses the full block
  without the desk, like Profile; the orbs column does not show). **Dock:** switch `CLUB_DOORS.members`
  on (Events stays off): the dock is Community, Learn, Members, Profile; `dockPlace('/members')` is
  Members.
- **Members page** (desktop 600 main column inside the 1096 block with the "How places are decided"
  card and "Your people" card in the second column from `xl`, as in `leaderboard.png`; one column
  below): `HeadingRow` "Members" with the line `{total} people in the club`; the **Leaderboard
  card**: Nib Pro 600 heading, the window toggle (All time | This month) and the board toggle in pill
  `Segmented`s, a **podium** of the top three (first taller, white, black numeral disc, serif position
  numerals; avatars 56 no ring; the metric: the rank as its hexagon emblem (§17) and its name in Nib Pro, stacked on a phone, or the
  day count with a flame),
  list rows 4 to 10 (serif position numeral, avatar 40, name 480, metric, a Follow / Following pill
  using the existing follow mutation; hover wash per §13.1; a "Moved up" chip on Climbed most), a
  "Show more" ghost pill (loads up to 50), a pinned **"You"** row at the bottom of the card when the
  viewer is outside the visible places ("You are 14th this month", their avatar WITH their ring, a
  1px `brand` edge) or "New this month" for new members; the note at the card's foot saying how the
  board is ordered (strings from the mock). States: loading skeleton, error with retry, empty board
  ("Nothing here yet this month", the kit `EmptyState`), a short board (fewer than 3 draws a list, not
  a podium). Then the **directory**: the 48px pill search field, the All / Mentors / Following pill
  toggle, one card of member rows (avatar no ring, name 480, rank as text per the byline rule, the
  Mentor pill where it applies, Follow pill), paged by cursor. Rows open the profile.
- **Desk panel "Top members"** (from `xl`, on Home, channel, tag, All channels, Search and post
  pages like the rest of the desk; SECOND in the desk, right under "Your climb"): This month fixed,
  the Ranks | Streaks small pill toggle, five rows (numeral, avatar 36 no ring, name, the metric on
  the right: rank name or day count with a flame; `movedUp` shown as the small up arrow after the
  name on Ranks), the viewer's "You" row when outside the five, "See full leaderboard" linking to
  `/members` with the board and window preselected (`?board=&window=`). Short and empty states from
  `top-members-states.png`. The desk stays sticky and scrolls inside itself.
- **Phone:** no desk; a "Top members this month" teaser row of the top three faces at the top of the
  Members page that scrolls to the full card (see `leaderboard-phone-full.png`).
- Data: `useLeaderboard(board, window, limit)` and `useMembersDirectory(filter, q)` in
  `lib/queries.ts` (infinite query for the directory, stale time ~60s for the leaderboard, signed in
  only); pure helpers (place labels "1st/2nd/14th", metric text, "You" row decision, ordering of the
  podium) in a tested lib file. Follow mutations update both lists (invalidate or patch). The tab
  title "Members". Other members' ranks are text, never rings or rank colours; the viewer's own ring
  stays.
- Docs: `ARCHITECTURE.md` (route, dock, desk panel), `COMPONENTS.md` if the kit gains a piece, this
  file's `14.4 Build: where it differs`.

### 14.4 Acceptance
As §11.9/§12.0/§13.5, plus: both boards and both windows render from real endpoints; the podium and
list match the PNGs side by side at 1440x900, 1280x800, 1100x800, 390x844; the desk panel sits
second and scrolls with the desk; the "You" row, "New this month", ties and the empty/short states
are covered by pure tests; no XP number anywhere (grep the responses and the UI strings); the
viewer sees themself only if eligible; Mentors and the Team never appear; the dock's Members item
selects on `/members`; kit, app, admin and server checks green.

### 14.5 App: where it differs from §14.3 (2026-11-27)
Built in onli-app (`src/app/(tabs)/(members)/members.tsx`, `src/components/leaderboard.tsx`,
`top-members.tsx`, `members-directory.tsx`, the pure `src/lib/leaderboard.ts` with its tests) and
one kit change (`Segmented` `variant="brand"`, the pill with a Club Blue thumb, and `small`, 13px
labels with 12px sides). The `brand` look went in §16: every switch is the black pill.
- **Contract:** a leaderboard item's `user` is the `FollowCard` shape (UserCard + `isFollowing`), as
  the directory's are, so its Follow pill knows its state (decided with the reviewer while building).
- **Route:** Members is its own tab group, `(members)`, because the dock draws tab routes; the shared
  stack's directory became `(home,learn,members,notifications,profile,search)` (renamed with a plain
  `mv`, so git shows it as deleted and new files), with `members` as that tab's anchor, so a profile
  opened from the board is pushed inside Members and Back returns to it.
- **Layout:** the main column is 600 at the feed's place (the shell's `left` in from the block) from
  `xl`, as the mock-up draws it, not `WIDE_COLUMN`'s 716; from `lg` to `xl` it is centred, and the
  side cards are not shown. The heading's line is §14.3's "{total} people in the club" (the
  directory's All total), not the mock's longer sentence; the phone keeps it and does not repeat the
  count beside the directory's toggle.
- **Toggles:** the window toggle and the desk's are `small` (36px, 13px); the board toggle is the
  36px pill (the mock's is 40), Club Blue until §16 made every switch black. A toggle row wraps under the heading when it does not fit
  (360px phones); on a phone the board toggle is not stretched to the card's width as the mock's is.
  The directory's toggle is `small` on a phone.
- **Board names:** How places are decided names the boards as the toggles do (Climbed most, this
  month; Most active days, this month), not the mock's "Highest ranks, this month" / "Longest
  streaks, this month" (§14.1). The month note names the IST month ("since 1 November").
- **Follow pills** are the kit's `sm` (28px; the mock draws 32, and the kit's `cn` cannot override
  a size class): black with a plus, ghost with a check. *Superseded 2026-12-23 (§26): blue, as
  everywhere else in the app, with no plus.* Your own directory row has no Follow.
- **Photos:** a member with no photo shows the kit's person glyph, not the mock's initials.
- **"You":** a member not listed on a board (nothing to show) gets no row; a new member's row reads
  "New this month" (the page: "New this month" in place of "You are 14th"; the desk: "You" with "New
  this month" beside it, no numeral), and the mock's "Your first post that gets 10 likes moves you
  into the hundreds." is not drawn. The pinned row's Your climb opens `/progress`.
- **Empty and short:** the page's empty board is §14.3's "Nothing here yet this month" ("Nothing here
  yet" on All time) with the desk's line under it; the desk's empty state is the mock's "No one has
  moved yet this month." with the same line, on either board. Under fewer than five desk rows:
  "Only {n} members have moved this month. Each post, comment or reply counts." on either board.
  A class counts for neither board (watching one earns no XP and no streak day since 2026-09-04),
  so the mock's "class watched" is left out of every line, How places are decided included. On
  an error the page shows retry; the desk drops the panel.
- **Directory:** the search's placeholder is "Search by name or handle" (the endpoint matches no
  skills, so not the mock's "...or skill"); rows show the handle, not the mock's bio line (no bio in
  `UserCard`); the empty states are "No members found" / "Try another name or handle.", today's
  "Not following anyone yet" / "People you follow appear here." and "No members yet".
- **Desk rows:** photos 36 (§14.3), not the mock's 32.
- **Seen:** the real endpoints answer (both boards and windows empty, `me` null for the signed-in
  admin; the directory lists the two Team accounts; `filter=mentors` answered 500 while the server
  was in progress), so the empty states were seen with real data. The podium, rows, ties, Moved
  up, the pinned and in-list "You", "New this month", Show more, the short and empty desk boards,
  the error state, paging and Follow were seen through a page-only `window.fetch` stand-in shaped
  as §14.2 (follow requests answered by it too, nothing written).

## 15. Placement (2026-11-27)

Himanshu's decisions on the second polish batch (`onli-app/docs/PLACEMENT-2026-11-27.md`, which
holds the measurements and the acceptance). From `lg`:

- **Three page kinds.** Feed: the orbs, the 600 main column, the desk (Home, a channel, a tag, All
  channels, Search, a post). Side: the main column from the shell's left edge, a side column in
  the desk's place (the batch page, a class or bonus-video page, both profiles, Progress,
  Members); below `xl` the main column is the whole shell. Single: one 600 column centred in the
  shell (Learn, Rewards, Your notes, Likes, Reposts, Votes, the follower lists, Activity,
  Settings). Within a kind the columns never move. Supersedes §14.3's Members column (it was the
  feed's) and §12.2's 680 Activity sheet (now 600, with the title on the paper above it).
- **One title height.** Every page's title starts 16px under the top bar, level with the first
  card of the orbs, the desk and a side column; a side column's top is the heading's top (a
  profile's is its card's). Media pages keep the video first and the title under it.
- **Back on the desktop.** The round 40px Back starts every pushed page's heading row at the main
  column's left edge, 12px before the title and centred on its first line. Another member's
  profile has it on a row of its own over the profile; a class or bonus-video page has it before
  the trail over the stage. The batch page drops "Learn › Batch" (§11.7) for Back and the title.
  Home, a channel, All channels, Search, Learn, Members, Activity, your profile and Settings have
  none.
- **Settings** (supersedes §12.5's 240 list beside the page): the single column, with the list at
  its left from `xl`, from the shell's left edge to the gap before the column (208 at 1440), its
  top the title's; from `lg` to `xl` the four sections are a row of pills between the title and
  the page.
- **Smaller placement:** a channel's description lines up with its title's text; the account
  menu opens as the Activity panel does (right edge on Write's, 8px under the bar's controls) and
  the gear wears the bell's white disc while it is open; on a phone the Directory heading and the
  day and Posts headings line up with the page's edge, and a two-line header's Back stands on the
  title's first line.

## 16. One look per thing (2026-11-27)

Himanshu decided the first three on 2026-11-27; the rest are the reviewer's rules, which he may
overrule (`onli-app/docs/LOOKS-2026-11-27.md`).

- **Selected.** An option you pick (a switch, a choice chip) is selected in black: the kit's pill
  `Segmented` with its black thumb, everywhere; blue is never a switch. A place you are (the orbs,
  the Settings list, a menu's row) wears the pale blue `SELECTED` wash with blue; the dock's white
  pill is the same "you are here" on black. A count in a switch is a quiet tag (grey on an idle
  option, white on a light wash over the black thumb), never blue: blue and red counts mean unread.
- **Four headings, and no others.** The page title (Nib Pro 600, 28/34, 24/30 on a phone), a
  section on the paper (Nib Pro 600, 22/28, the kit's `SectionHeading`), a card's title (Nib Pro
  600, 20/26, the app's `PanelTitle`, which dialogs use too) and a group label (Garet 480, 13/18,
  `ink-muted`, sentence case, the kit's `SectionLabel`).
- **Text boxes.** Pills for searches and the comment box, the box with 12px corners (`rounded-md`,
  never square, §21) for forms and the class note box, and every one with the same edge, `line-input` (3.7:1 on white), and the same focus:
  the edge in `focus` with a 1px ring inside it, 2px of blue (`Input`; the `FIELD` and
  `FIELD_FOCUSED` recipes for a box that holds its field). Something that only looks like a field
  and opens something else (Home's "What are you working on…") is a button and keeps its look.
- **A comment's actions are a post's**: the bare heart with its count and a plain "Reply", in the
  post's tone and hover, scaled to a 32px row with a 16px heart.
- **Dates.** No clock before a comment's date, as a post has none; a quoted post's time follows its
  channel under the name, as a post's does; past five weeks a short date drops this year's year
  ("6 Oct", but "6 Oct 2025").
- **A card's link to its fuller page** sits at its head's right, muted, with a chevron, and a card
  has one: Top members' "Leaderboard ›" (its switch moves under its title), the batch page's and a
  class page's "Your notes" with "All notes ›".
- **Arrows.** ↗ only for leaving Onli (an outside site, LinkedIn, a file); every row that stays in
  the app ends in ›.
- **Polls.** Solid blue with a tick means your vote and nothing else; where you have not voted and
  see results, the leading choice is marked by its label and share in Garet 480 on the pale fill.
- **Pills side by side** are Garet at one height and one size: the profile's rank pill is the
  role pill's (`Tag`), keeping its ring. Nib Pro stays for headings, big numbers and rank names in
  running text.

## 17. Profile and Learn pass (2026-11-27)

He found Learn empty on desktop and the profile "not given the same attention". Causes and what
changed (onli-app only; no kit change):

- **Profile tabs did not animate on Posts.** The toggle is the kit's pill `Segmented` everywhere, but
  the profile drew Posts in a `FeedList` and the other two panes in a `PageScroll`, each with its own
  copy of the header, so switching to or from Posts rebuilt the toggle (new thumb, invisible until
  measured, no slide) and the page jumped to the top. Now one `FeedList` holds every pane: Standing
  and Certificates are its `pane` prop (the posts' place, under the same header). Both profiles.
- **The wash ended in a line.** `ProfileWash` started at full colour under the top bar, so at rest it
  met the bar in a hard edge and, scrolled, showed as a yellow strip with the photo cut flat at the
  bar. Its vertical gradient now starts at the paper and comes in by 28%.
- **Empty fields were invisible.** Location, skills and bio draw only when filled and nothing told a
  member they exist. Your own profile gets `ProfileGaps` ("Finish your profile") under the card, and
  "Joined" among the facts as another member's has.
- **Badge grid:** the cell is 100px (a third of the desk's card) so "Indispensable" is one line, and a
  name may take three lines ("Course Complete: The AI Film Maker's Cohort Program").
- **Learn was the phone layout in a 600px strip.** It is now a `WIDE_COLUMN`: each course a card with
  the cover beside the words from `md`, the batch `Tag` and an ink Continue button; from `xl` a side
  column of Up next with Join, a reward ready, the newest certificate and Your notes (the desk does
  not reach Learn); below `xl` those come under the courses. Supersedes "a 600 column" in §12.0 and
  the card in §12.3. Still missing (no data): a course progress ring.
- **Badge art, fourth version, in the brand's own terms (his call, 2026-11-27 night).** Direction B
  (a colour per kind of badge) and two further attempts (a rendered brand look, then five concepts
  in `brand-mockups/badges/five/`) were rejected; he kept the vector medals and asked for them to be
  put on the branding in shape and colour with some flair. Then, on seeing that version: legendary
  must be a smooth gradient, not stripes; the drawings were not centred; the corner square had no
  reason to be there; and black discs "will not look good". What the Branding folder says, and what
  stands: the brand colour-codes nothing by kind (its sub-brands are all one blue box), so the disc
  is the rarity and climbs the brand's blue (Club White, a pale blue, Club Blue, then the spectrum as
  a smooth gradient ending in Club Blue), and the kind is carried by a pictogram, the brand's own
  wherever it has one (`brand-pictograms.ts`: plane, zigzag, sparkle, compass, arrow, globe, clover,
  star, gem, spark, the club's ovals), with the robot, laurels and lightning bolt gone. Every drawing
  is measured and centred optically on its disc (a `FIT` table, redone when a drawing changes).
  Locked is a dashed empty circle with a grey pictogram. A badge that needs a symbol the brand lacks
  is drawn in the pictograms' idiom. The six rank emblems are hexagons (a badge is a disc): after
  he found a reference with glossy hexagon gems and said they would suit emblems, they became a
  rounded point-up hexagon with a lit rim, a soft top-lit face in the rung's spectrum colour, the
  brand pictogram embossed on it (spark, arrow, clover, star, globe, gem; the compass read as a
  no-entry sign) and a soft shadow, centred by the same measurement. They carry gradients, so each
  call issues its own gradient ids, and no filter (§17, COMPONENTS.md → Rank insignia). The
  reference's own colours (green, blue, gold) and its crown and diamond were not taken. They show beside a rank's name on the Members page's
  boards (podium, rows, and the desk's Top members) on each directory row and in the rank pill on a profile (own or another member's), which reverses The
  climb's "ring and name only" for ranks there (his call, 2026-11-27); bylines stay text-only, and the
  profile and Progress are unchanged. Grain, chrome and mesh-gradient looks were tried and are not shipped;
  `brand-mockups/badges/` holds the attempts. Still out of scope and unchanged: channel glyphs and
  the certificate emblem.

## 18. The streak in the top bar (2026-11-27)

Himanshu's decisions, onli-app only (no kit change). Supersedes §11.3's Write pill, the gear and
the order in §13.2, the account menu line in §15 and the desk's streak card in §11.4.

- **No gear in the top bar.** Settings belongs to your profile: the gear on your profile card now
  shows at every width (before, below `lg` only) and opens Settings, where Help and Sign out
  also live. The account menu is gone.
- **The bar's right end is the bell, Write, then your streak** at the far right, on every width:
  from `lg` after the search field; on a phone after the search button (wordmark, search, bell, Write, streak).
- **Write is a round button** (his second call the same day): a black 40px circle with a white
  plus, the same at every width; the phone's floating Write over a tag's feed is the same circle
  at 56px. The "Write" pill with the blue spark circle is gone.
- **The streak is the pill**: white on the paper, 40px, a flame then the days in words ("5 days",
  "1 day", "0 days"). The flame is lucide's, filled with the spectrum's warm end (yellow at its
  foot to orange-red at its tip) while a streak is live, only its outline in those colours while
  the day is at risk (the "hollow flame" of the progression rules), grey with no streak. It
  replaces the first build's ring button. It lifts on a soft shadow under the pointer, as a white
  tile on the paper does, and keeps the shadow while its panel is open. A small red dot at its top
  right while the day is at risk or a broken streak can be restored (the reviewer's addition: the
  desk card that showed "Ends tonight" and the Restore offer is gone, so the bar says it; he may
  overrule).
- **From `lg` a click (not a hover) opens the streak panel** under the bar's controls, its right
  edge on theirs, as the Activity panel opens: 340 wide, radius 24, the Restore offer when there
  is one, the streak's row (ring, title, today's line, rest days, "Ends tonight"), the last 12
  weeks of dots with the longest streak (without Progress's rest-day sentence, which would leave
  one word on a line at this width), a line, then your rank with how far it is to the next
  and a 6px spectrum bar, and a "Your progress" pill pinned at its foot. Below `lg` a tap opens
  Progress instead.
- **The desk loses the streak card**; Your climb, Top members, Up next, a reward ready and Keep
  learning stay. Your profile and Progress keep their streak cards.

## 19. No pale blue on grey (2026-11-27)

Himanshu found the poll's pale blue share "barely visible", worse inside a quoted post, and the
compose dialog's Photo / Video / Poll pill unreadable under the pointer, and asked for the cause to
be fixed everywhere. The cause: the pale blues (`brand-faint` #F0F5FE, `brand-subtle` #E6EEFD,
`surface-hover` #EBF2FE, `surface-press` #DCE8FD) have the paper's lightness (#F2F2F3, sunken
#EDEDF0), so on grey they disappear, and a grey block inside a grey block has no shape. Every page
was scanned in the running app for a pale fill or hover on grey and for grey on the same grey; the
rules, and what changed (onli-app, plus the kit's disabled button; COMPONENTS.md → Hover and press):

- **A control straight on the paper takes a paper recipe** (`PAPER`, `IconButton variant="paper"`,
  `Button` `secondary`), never the blue wash: Activity's Notification settings gear and Your notes'
  ··· menu (`ActionMenu paper`), a class's heading row on Your notes, "Sign out of all other
  devices" (now the ghost pill).
- **Inside a white surface, a block that holds controls or coloured marks is white on a 1px `line`
  edge**, never a grey fill: the quoted post (`EmbeddedPost`, whose edge darkens under the pointer),
  the poll editor, the push banner, the streak panel's Restore offer. A grey block holds only words
  (a class's note, a removed post's text) or is itself one control whose hover is `EDGE`: the
  Members page's Followers / Following tiles and a light banner's Pause, whose blue hovers did not
  show.
- **The composer's tools sit on the dialog's white**, as Home's composer's do; the grey pill round
  them is gone.
- **A poll's choices are white pills on an edge**: a choice to vote for is the ghost pill (its edge
  turns ink under the pointer); a result fills to its share in `surface-press`, the deeper pale
  blue, inside a white pill on a `line` edge; your vote stays solid blue. Facebook draws its polls
  the same way, so the look is familiar.
- **A disabled button keeps its shape on the paper**: the paper fill now sits inside a 1px `line`
  edge (an inset ring, so no size change). *Since 2026-12-23* a disabled ghost, which has no shape,
  is its muted label alone: the composer's three tools turned into grey pills that touched the blue
  frame.
- The orbs keep their pale fill: their 2px blue ring or `brand-edge` edge gives them their shape.

## 20. Learn, detail pass (2026-11-30)

Himanshu: the newest-certificate card (Learn and the profile's side column) was off the brand and
had no alignment, its gold emblem not ours; a course card with a two-line title had more inset
below its cover than above. onli-app, plus the kit's palette losing the steps only that emblem read.

- **Your newest certificate is the batch page's certificate card** (`CertificateSummary band`):
  the 150px black band with the brand's 3D trophy and the spectrum line, then "Certificate earned",
  the course's title as a card title, "{batch}, issued {date}" and the number, Download (it was
  missing) and the two LinkedIn buttons, and the QR line. One look for a certificate wherever it
  stands. The body is 20px in, as its sibling cards' are, so every side card's words start on one
  line (the band card had 16, on the batch page too). The buttons stack in a narrow card and stand
  in a row in a wide one; `sm` only in the `xl` side column.
- **The gold emblem is gone.** Where a certificate sits beside its words (a profile's Certificates
  cards, the batch page's dialog below `xl`) its mark is that band in small: the trophy on a black
  square over a 3px spectrum line (`CertificateMark`). Home's certificate slide keeps the stamp
  (§13.8). The kit's `amber` 100, 300, 500 and 700 and `green` 600, which only the old emblem read,
  are deleted (§3.1, TOKENS.md).
- **A course card's cover fills the card's height** from `md` (at least 16:9), so the inset is 8px
  all round whatever the title's length; below `md` it stays 16:9 over the words. The class beside
  Continue is its title over its section, one line each (it wrapped under the button, unlabelled).
  The batch tag is `ink`, as on the batch page and Your notes. The cover grows 3% under the pointer
  and the chevron steps 2px on.
- **Your notes on Learn is the batch page's card** (count, newest note with its class, "All
  notes ›"), across every course, in place of a bare row; with no notes, the same line on what
  notes do.
- **The reward's Copy pill is its code's height** (36px, it was 28), on the desk and Rewards too.
- A profile's certificate card titles the course with `PanelTitle` (§16's card title; it was
  18/24) and centres the mark against the words.
- **The LinkedIn card image** (`onli-app/public/certificate-share.png`, what a shared certificate
  link shows) is redrawn the same way: the black panel with the trophy over the curved grid and the
  spectrum line on its edge, beside the logo, "Certificate of completion" in Nib Pro and "Verified
  on Onli" with a blue check, on white. It was the gold emblem in Geist on the old paper.

## 21. No square text boxes (2026-11-30)

Himanshu found the note box with square corners and said no text box is square: a pill, mostly
for search, or curved corners for the rest. Measured in the running app across every screen with
a text box (Home, Learn, profile, Members, Search, Activity, Rewards, Progress, All channels, a
post, the compose dialog and its poll, Settings, onboarding, Your notes, a class page), and
scanned for any bordered box with corners under 10px: the note box was the only one, at 0px. It
is one component in two places, the class page's writing box and Your notes' edit box. Cause:
`GrowingInput` repeats the kit `Input`'s box but never had its corner radius, and each caller
added its own (the comment field its 25px), so the note box, which added none, was square.
`GrowingInput` now draws the shape itself: the kit box's 12px corners by default, the comment
field's pill (25 round) with `pill`. Every other box was already right: the kit `Input` at 12px
(Settings, onboarding, sign-in), pills for the searches, the emoji picker's search and a poll's
choices, and the post body has no box.

The panels were square everywhere by the rebrand (Task 3), fields included: `inputCls` and
`Select` (one copy in `onli-admin/src/lib/ui.tsx`, one in the kit's `src/panel/ui.tsx` for
onli-creators) had no radius, so every text box and select in both panels was square. His call
(2026-11-30): round the fields only. `inputCls` now draws `rounded-md`, or `rounded-full` with
`px-4` given `pill` (the 16 `type="search"` boxes, 8 in each panel), and `Select` draws
`rounded-md`. Buttons, tags, chips, cards, tables, menus, dialogs, drawers and checkboxes stay
square there. Seen in the running admin panel (Users, Access list, Orders, Resources, Levels,
Config, a course, a batch's three tabs, a channel's drawer), which turned up three more things,
fixed: `Select` was 39px beside 36px boxes though its comment says it matches them (now `h-9`);
the searches that used the dense `sm` size (28px, meant for the course outline's nested form)
sat beside 36px buttons, so every search is the standard 36px; and the Users search cut its own
placeholder off (256px of words in a 256px box, before this change too), so it is 320px wide.
onli-creators takes the same kit code but was not running, so it was not seen.

## 22. The admin panel takes the app's design system (2026-11-30)

Himanshu, after the fields were rounded: the admin panel "does not follow the design system, it
is way too blocky". Task 3 had made it square, shadowless and black-edged, a look the app never
had: black table header bars, a black current row in the sidebar, Bleur Neue capitals in square
tags and eyebrows, square buttons, cards, switches and tab thumbs, dialogs edged in black. The
panel now draws the app's own components (onli-admin `src/lib/ui.tsx` and the shell, one place
for every screen), from the app kit's recipes, not new inventions:

- **Surfaces.** White cards with 24px corners on the paper and no edge (`Card`, `Stat`); no rule
  under a card's head, the page header, the logo or beside the sidebar. A card's title is the
  app's `PanelTitle` (Nib Pro 600, 20/26), the page title Nib Pro 600 at 28/34.
- **Pills.** Buttons (`BRAND_FILL`'s blue shadow under the pointer, `GHOST`'s white on a
  `line-strong` edge turning ink, the 97% press dip), tags (sentence case, Garet, grey
  `surface-sunken` for the quiet one), chips, the dropdown trigger, icon buttons, the reorder
  stepper, switches and progress bars. `Segmented` and the page `Tabs` are the app's pill switch
  (black thumb, a count a quiet tag); the underlined tabs are gone, as they went from the app.
- **Tables.** Muted Garet headings over a hairline instead of the black bar; rows washed pale
  blue under the pointer, as a row in a white card is in the app.
- **Sidebar.** The app's Settings rows: 40px pills, the current one on the selected wash in
  `brand-strong` with a blue glyph; group labels are the app's `SectionLabel` (sentence case,
  muted), not blue capitals.
- **Floating layers** (dialogs 16px, the drawer 24px on its left, menus and popovers 16px, the
  chart tooltip 12px, toasts, the upload tray) sit on the app's `shadow-pop` with no edge.
  Amended 2026-12-10 (Himanshu): menus and popovers also take the app's 1px `line` edge (§7.4),
  in the panel as in the app, where the search dropdown took it too; dialogs, the drawer, the
  tooltip, toasts and the tray stay edgeless.
- **Smaller boxes** inside a card (notes, the pick list, previews, the moderated post's text, a
  link card) have 16px corners; thumbnails 8px; a checkbox 5px. A chart's bars and keys stay
  square.

Seen in the running panel on every screen (Dashboard, Moderation, Users and a member's drawer
and menu, a dialog, Access list, Channels, Tags, Badges, Levels, Rewards, Products, a course, a
batch's tabs, Resources, Orders, Config). onli-creators still has the square look: its kit is
`onli-ui/src/panel` (COMPONENTS.md → Panel kit), not yet changed.

## 23. The centred shell (2026-12-01)

Himanshu accepted the wider shell on 2026-12-01 (main column 680 and desk 360, were 600 and 340),
then approved the centred shell from `brand-mockups/centred/`, version A, so the main column, the
search field and the dock share the page's centre. The rule, worked out from the page's width
less 24 at each side (`avail`): from an `avail` of 1280 the shell is two side columns of
clamp(300, (avail - 760) / 2, 360) around a main column of clamp(600, avail - 80 - 2 × side, 680),
40px apart; below it, today's orbs 76, main 680 and desk 360. In a 1366 page: 300, 638, 300; in
1440: 316, 680, 316; from 1536: 360, 680, 360. A feed page's left column is then the channel list,
one white card with every channel's full name. onli-app `docs/CENTRED-SHELL-2026-12-01.md`.

2026-12-01, review: at a 300 side the desk's Top members rows (§14.3) cut every name, so a desk row
now puts its figure under the name as a caption (the rank's emblem and name, or a flame and the
days), on both boards and at every width; the Members page's boards keep theirs.

## 24. Three columns on every side page (2026-12-01)

Himanshu approved the mock-ups in `brand-mockups/centred/` ("Build all") on 2026-12-01: in the
centred shell, your profile, another member's, Progress, Members, Learn and a batch page use all
three slots instead of stretching across the left and middle ones. The left column holds who or
where you are: the identity card (photo 96, name, rank, about, follow counts as figures over
captions, the profile's buttons full width), the Members views, the Learn list, or the batch's
course card with its road, a row per section that opens it and scrolls to it. Members and Learn's
lists take the channel list's look (a white card of rows, each glyph in a 36px circle). The
middle slot holds the page's list at the main column's width; the right keeps the page's own side
column. Below the centred shell every page is as before. onli-app
`docs/THREE-COLUMNS-2026-12-01.md`.

## 25. Badge grid and the badge popup (2026-12-09)

Himanshu asked for the badge popup to be the best moment in the app. onli-app only; no kit change.

- **The grid is three to a row everywhere**, names in two lines at most (it was two to a row and four
  lines in a side column, fixed 100px cells that fitted two at 360px elsewhere). Each cell is a button
  that lifts 2px under a pointer and scales to 0.97 pressed, and opens the popup.
- **The popup** is the white dialog panel with the medal large on a stage: a halo in the rarity's colour
  (grey, Club Blue, the spectrum for legendary) and, from rare, rays turning behind it under a fade that
  keeps their ends soft. The light is no longer confined to the stage (round 2, 2026-12-09, his words: much bigger, under the badge and ending around the text): it fills the whole panel behind its content, centred on the medal, a smooth radial falloff that ends near the date line, clipped to the panel's rounded corners, with the rays gone by 72% of its reach so the words stay readable. The medal flies from the tapped badge in the grid to its place in the popup, which hides the grid's own while it is open, then lands into the rings, sweep and confetti. Under the stage the rarity as a pill in its colour (grey, pale blue, Club Blue, a
  spectrum fill), the name in Nib Pro 600, the description and "Earned 3 December 2026" behind a calendar
  glyph. Confetti is square, in the spectrum, and may leave the panel. A badge still to earn has no halo, rays or confetti:
  the grey medal in its ring on a shorter stage, how to earn it and a spectrum bar (as its ring is) filling to "3 of 10". The pale blue pill sits
  on white, not grey (§19). Motion and its exception to the 300ms rule: onli-app/docs/MOTION.md.

## 26. Rows and insets (2026-12-10)

Himanshu picked from a picture of the options (brand-mockups/consistency/), after a sweep found the
same list built three ways. onli-app only; no kit change.

- **A list row in a white card** rounds its hover and its current wash at 24: a 48px row is a pill,
  a taller one (two lines, a member, a notification, a class, a resource) rounds at 24. Rows are 2px
  apart, so the current row and a hovered neighbour never merge, and no line runs between them.
- **A white card with a list** puts its rows 14px from its edge, 6px into its 20px padding, so a
  row's circle or icon starts under the card's title, 20px in. A card without a title pads its rows
  14px from every edge.
- **A menu or popover row** keeps 16px corners, 2px apart, 6px from the menu's edge: the ··· menu,
  the @ and # suggestions, the channel picker and the search dropdown. The phone's bottom sheet is
  unchanged.
- **The phone's Settings list** is the side lists' list: white circles on a `line` edge, pill rows,
  the hint under each name, no chevron (it was grey discs, lines between rows and chevrons). Progress's
  Rewards row is the same row. The Settings pages' own rows (switches, the email, devices, the help
  rows) keep their look inside the new card.
- Off-scale corners went to the scale: notifications 20 to 24, the members directory and the Members
  page's top-members teaser to 24, the desk's Top members 14 to 24, the leaderboard's rows 16 to 24
  and its podium tiles 18 to 16.

- **Since 2026-12-23** (Himanshu, onli-app/docs/DETAIL-AUDIT-2026-12-23.md): every card stands 12px
  from a phone's edges, on every page. An unread notification is its row on the pale blue wash, the
  one a new comment wears, and no blue dot (§12.2, §12.8). On a phone that row's wash, and the blue
  edge of your own leaderboard place, stand 8px from the card's edge, not 14, so the content keeps
  room inside them without moving.
- **One set of left edges on a phone** (2026-12-23): cards at 12px; titles, section headings, pill
  switches, search fields and loose buttons on the paper at 16, under the wordmark and Back; a
  card's words 20px into it (posts, comments, channel tiles, notes and the composer 16). The identity card, the
  Settings forms, the leaderboard, class and resource rows and Activity were each 2 to 8px off. The
  Settings pages' own rows start 20px in too now, and a class's status circle is 40px, a resource
  row's (§12.3). The rank ring's edge, not the photo's, meets that line.
- The phone dock keeps 8px free each side at its widest (it was 12): "Community" lost its end at 360.
- **His choices from the same list** (2026-12-23, "Go ahead"):
  - **Follow and Join are blue everywhere** (`primary`), a class's and an event's Join too; white on
    a dark slide, where blue would not stand out. Black stays the way on: Continue, Next, Publish.
  - **People in a list** have a 40px photo and a 15px name: the directory (44 before), followers and
    following, search, likes, votes and mentors (32 and 13), the leaderboard on a phone (36), the
    desk's Top members (36 and 14). A follower's row is the directory's row. The search dropdown and
    the @ suggestions are menus and stay smaller; comments stay a step under posts.
  - **Titles only in the four headings' sizes** (§16): Continue's 26 and a phone's 18px weeks, a
    film's 28 and 36, the vote banner's 21 and 36, the results card's 22/26 and 28/32, the Events
    banner's 26 and 30, sign-in's, onboarding's and the notices' 28 on a phone (24 now), the event
    and badge pop-ups' 26 (24 now).
  - **Share on WhatsApp is one white pill** with the share glyph, on white, paper, black or blue; its
    white circle where a phone has no room beside a title. It had five looks.
  - **The leaderboard's two switches are one size**, the small one.
  - **The vote banner moves once** as it opens, then rests; its light and rim looped for ever.
  - **An event card's date circle, and "Live now", stand at the cover's top right**: at the left the
    circle covered the logo a cover carries there.
  - "Where it came from" has no lines between its rows.

## 27. Twenty more badge drawings (2026-12-22)

He asked for 20 more badges and approved the list with a drawing named for each (onli-server
`docs/PROGRESSION.md`, "Badges"). The brand has no symbol for any of them, so all are drawn new in
the pictograms' idiom: one flat colour, heavy solid shapes, real holes, each measured and centred
(`FIT`), checked at 40 and 28px and in its locked grey.

- White: First Vote a ballot box, On the Guest List a ticket.
- Pale blue: Warm Welcome an open door, Team Player two linked rings, Showcase an easel, Night Owl a
  crescent moon and a star, Note Taker a notebook.
- Club Blue: First to Reply a stopwatch, Columnist a pen nib, Panellist a microphone, Worth Sharing
  two looping arrows, Talk of the Club a megaphone, Crowd Favourite a rosette with a heart, Early
  Riser a rising sun, Comeback a boomerang, Half Century a raised cricket bat and the ball,
  Lifelong Learner a stack of books, Official Selection a film reel.
- The spectrum: All-Rounder a wheel of six parts, one for each craft; Award Winner a trophy.

## 6. Known follow-ups outside these three repos

- **onli-server emails** import `webFontFamily`, `webFontHref`, `radii` and `wordmarkSizes`
  from `@onli/ui/tokens`. They keep working while the server is pinned to the kit's `main`,
  and must be redrawn before `branding` merges.
- **onli-creators** reads the panel kit, which is only made consistent here, not redesigned.
  The panel kit's `Pill` and `ProgressBar` keep a tone named `accent` that now draws black,
  because onli-creators passes it; rename it when that repo is opened. It also needs, before
  `branding` merges: its `src/index.css` imports `@onli/ui/css/wordmark.css`, which is gone (the
  build fails once creators re-pins the kit; its sign-in's `.wordmark` markup goes with it, as
  admin's did, to `logoDataUri`); `text-accent-strong` in `home-parts.tsx` and `course.tsx` names a
  removed token; and it declares no `@font-face` for Nib Pro, Garet and Bleur Neue, which
  `fonts-web.css` now names, so its text already falls back to system fonts.
- **Native Garet weights** need static Garet files from Thinkinbirds.
- **Font licences** for all three families must be confirmed before anything ships.
- **Certificate** redraw to the kit's own design, and the **wording** pass, are separate work.
