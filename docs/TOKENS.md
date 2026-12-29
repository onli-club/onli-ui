# Tokens

Source: `src/tokens/`. After any change run `bun run generate` and commit the regenerated
`src/tailwind/preset.js`, `src/css/theme.css`, `src/css/base.css`, `src/css/fonts-web.css`,
and `src/tokens/dist/` (plain ESM `.mjs` + `.d.mts`, what `@onli/ui/tokens` resolves to — onli-server
imports it for email templates and has no TypeScript loader in front of `node_modules`).

## Visual language

The Onli brand as The climb (onli-ui/docs/BRANDING.md §11): a Club White ground (`paper`), white
cards with no border and 24px corners, black (`ink`) for words and for the dock. Pills and
circles: controls, chips, tags and avatars are `full`, cards `xl`, the tiles inside them `lg`,
menus and popovers `lg`, dialogs `xl`. Club Blue (`brand`) is every action and selection, and one
6px blue frame per page marks what the member is working on. Colour is earned: the spectrum
(`rank-1` … `rank-6`, yellow to Club Blue) appears only where the member has progressed — their
rank ring, the climb chart, the streak ring, a course's road, a video's played
part — and in the brand's own art. Menus, popovers and dialogs float on the `pop` shadow, the dock
on `float`. Badge rarity keeps its grey → green → blue → gold ladder, and the rank insignia their
own hues. Everything is product-sized: body 14px, labels 13px, captions 12px.

## Semantic colors (use these, never primitives, never hex)

| Token | Class examples | Use |
|---|---|---|
| `paper` | `bg-paper` | App/page background (Club White) |
| `surface` | `bg-surface` | Cards, inputs, bars |
| `surface-sunken` | `bg-surface-sunken` | Wells, segmented track, skeletons (grey-200, `#EDEDF0`: 1.17:1 against white) |
| `surface-hover` / `surface-press` | `hover:bg-surface-hover` | The hover and press of a row or a quiet control inside a white card, menu or popover: a pale Club Blue wash, `#EBF2FE`, one step deeper pressed, `#DCE8FD` (BRANDING.md §13.1). Never the paper's grey (the old 5% black wash made a hovered row on white `#F2F2F2`, the paper itself). Glyphs on a lit row turn `brand`, labels stay `ink` (ink-muted text keeps 5.4:1 on it). The whole system is COMPONENTS.md → Hover and press |
| `surface-solid-hover` / `surface-solid-press` | `hover:bg-surface-solid-hover` | White with ink at 5% / 10% (`#F2F2F2` / `#E6E6E6`): the web panels' hovers on a white fill only. The member app never uses them |
| `ink-hover` / `ink-press` | `hover:bg-ink-hover` | A black pill under the pointer (`#1F1F23`, with `shadow-pill-ink`) and pressed (pure black) |
| `line-hover` | `hover:ring-line-hover` | The 1px edge (an inset ring, so nothing moves) a white card or row on paper, or a paper field on white, gains under the pointer (grey-400); pressed it is `ink-muted` |
| `brand-edge` | `border-brand-edge` | The blue edge of a hovered orb (`#B3CDF8`) |
| `focus-on-ink` | `focus-visible:outline-focus-on-ink` | The focus ring on black and on photos (`#4D8DFF`), where Club Blue does not show; on Club Blue the ring is white (`on-brand`) |
| `danger-edge` / `danger-press` | `border-danger-edge` | The danger pill: white on a `#F2C2BC` edge, `danger-subtle` under the pointer, `#FDE1DC` pressed |
| `ink` / `ink-secondary` / `ink-muted` / `ink-faint` | `text-ink-secondary` | Text hierarchy; `ink` is near-black `#111113` (18.9:1 on white, 16.9:1 on paper, 16.1:1 on sunken), never pure black: pure black is `black` in `colors.ts`, kept for the logo artwork and the heat ramp's top step. `muted` (grey-700: 5.7:1 on white, 5.1:1 on paper, 4.9:1 on sunken) is the floor for readable text incl. placeholders, inactive tabs and neutral labels; `faint` (grey-500, 2.8:1 on white) is for dividers, separators and decorative marks only (a sidebar channel's hollow bullet) — never text, never a functional glyph (chevrons, lock, cancelled marks use `muted`) |
| `ink-inverse-soft` | style colour | `#C9C9CF`, the dock's idle places on black (about 11:1 on `ink`), from the mock-up's `.dk` |
| `ink-inverse` | `text-ink-inverse` | Text on black and brand fills |
| `ink-inverse-muted` | `text-ink-inverse-muted` | Secondary text and glyphs on black: white at 62%, 7.8:1 (the `Text` tone `inverse-muted`). The one secondary level on black, so no screen picks its own opacity |
| `line` / `line-strong` / `line-input` | `border-line` | Hairlines (`#DCDCE1`, 1.4:1 on white: every panel's edge, the top bar's, a selected sidebar row's); `-strong` (`#C8C8CE`) for outlines (chips), spinners and emphasis; `-input` (grey-600, 3.7:1 on white) is the boundary of every text field, visible before focus (WCAG 1.4.11) |
| `focus` | `focus:border-focus` | Focus rings/borders (brand blue) |
| `brand` / `brand-strong` / `brand-deep` | `bg-brand` | Club Blue: primary actions and your own state; strong/deep = hover/pressed. White on `brand` is 5.7:1 |
| `brand-subtle` / `brand-faint` | `bg-brand-subtle` | Tonal fills (blue-100, `#E6EEFD`: a poll's ordinary share), selected states |
| `on-brand` | `text-on-brand` | Text/icons on brand fills (5.7:1 on Club Blue) |
| `heat-1` … `heat-4` | `bg-heat-3` | Activity-grid intensity ramp only (blue-400 → blue-600 → blue-900 → black). `heat-1` is 3.1:1 against the white card, so a one-action day is visible. Level 0 of the year strip is `surface-sunken` |
| `danger` / `danger-strong` / `danger-subtle` | `text-danger` | Destructive (4.9:1 on white) |
| `like` | `text-like` | Filled like/heart (brand blue: your like is yours) |
| `success` | `text-success` | Confirmations |
| `overlay` | `bg-overlay` | Scrims (black at 50%) |
| `rarity-{common,uncommon,rare,legendary}-{bg,line,ink}` | `bg-rarity-rare-bg` | Badge rarity, grey → green → blue → gold: `-bg` the solid face, `-line` the darker rim, `-ink` the white glyph/label (white on the common face is 3.7:1). Spent only by the rarity pill and the rarity text since 2026-11-27 (BRANDING.md §17): the medal's disc is the kind's brand colour and its ring the rarity, both set in `badge-art.ts` and `badge-medal-svg.ts` |
| `rank-1` … `rank-6` | `bg-rank-3` | The six rungs of the standing ladder, Beginner to Master, climbing the spectrum: `#F7D117`, `#EE8B3B`, `#E8557A`, `#9C8CF0`, `#4F86F2`, Club Blue. Fills and strokes only (the `ClimbChart`'s markers, the avatar's rank ring), never text: a rank name is always `ink`. `rankColor(step)` and the `RankStep` type (1 to 6) name them in code. The rank insignia keep their own hues (grey, bronze, green, blue, violet, gold), held in `rank-art.ts` from the primitives |

**Spectrum** (`spectrum` in `src/tokens/colors.ts`): 31 stops evenly along its length, passing
through `rank-1` … `rank-6` at every sixth, from the mock-up's `--spec`. For progress moments and
the brand's own art only — the climb chart, the rings, a course's road, the rank
bar, the certificate — and never behind text. It is not a Tailwind class: `SpectrumLine` draws it
as a gradient across its own length, and `spectrumAt(t)` (exported from `@onli/ui`) gives its colour `t` of the way along, for a node or an
arc. The stops are also `tokens.spectrum` (in `@onli/ui`, not in the generated `@onli/ui/tokens`)
for onli-app's celebration dots.

Primitive scales (`blue`, `grey`, `red`, `green`, `steel`, `violet`, `bronze`, `amber`) are what
the semantic tokens are built from, and hold only the steps something references: add a step
when a token needs one, delete it when nothing uses it. Read one directly only where no
semantic token fits; otherwise add a semantic token. `green`,
`steel`, `violet`, `bronze` and `amber` exist only for the gamification ladders and have no
other use; amber doubles as the gold.

**Why gamification breaks the one-brand-colour rule.** Everywhere else, colour means brand or
status. Rarity and rank are the exception on purpose: grey → green → blue → gold is a ladder
players read without a legend, which is what the no-tooltip rule needs, and a brand-only ramp
made adjacent tiers indistinguishable. Confine these tokens to badges and rank insignia;
nothing else in the product should wear them.

## Typography

Families (weight-specific names — never combine with `font-bold`/`font-semibold` weight
utilities; Android cannot synthesize weights for custom fonts):

| Class | Font | For |
|---|---|---|
| `font-display` | Nib Pro 400 | Page titles, big numerals, brand moments |
| `font-display-bold` | Nib Pro 600 | Serif emphasis in brand moments |
| `font-body` | Garet 400 | Everything read: body text, meta, captions |
| `font-body-md` | Garet 440 | Labels, navigation, tags, tabs |
| `font-body-bold` | Garet 480 | Names, headings, button labels |
| `font-tag` | Bleur Neue 700 | Not used in the product; kept until its last user is redrawn |

**Garet's weights are chosen by stem, not by name.** Garet's weight axis runs far heavier than
its numbers suggest. The stem of `l`, per 1000 units, measured from the supplied file with
CoreText, against Inter's:

| Axis | 400 | 440 | 470 | 500 | 600 | 700 | 800 |
|---|---|---|---|---|---|---|---|
| Garet | 84 | about 100 | 107 | 114 | 133 | 152 | 192 |
| Inter | about 80 | | | about 90 | about 104 | about 118 | |

So Garet 500 is as heavy as Inter 700, and Garet 700 is heavier than Inter 900. The axis is
smooth, so the product takes three points on it: 400 (stem 84) for everything read, 440 (about
100, Inter's medium) for labels, navigation, tags and tabs, and 480 (about 110, Inter's
semibold) for names, headings and button labels. **Nothing is set heavier than 480.** The
guideline's "500 for UI, 700 for buttons" is far too heavy on a screen. The family names carry
the true axis value (`Garet_440Medium`, `Garet_480SemiBold`).

Garet is also about 11% wider than Inter (its `n` advances 656 per 1000 units, Inter's about
590), so the scale sits a step below an Inter product's: Garet at 14px takes the room Inter
needs at about 15.5px. Sizes `text-2xs`(11/14) `xs`(12/16) `sm`(13/18) `base`(14/20)
`lg`(16/22) `xl`(18/24) `2xl`(22/28) `3xl`(28/34) `4xl`(36/40) `5xl`(48/54, the `display`
variant: the sign-in headline). A post's body, a comment and a field are
`base`; navigation rows, button labels and tabs are `sm`; meta lines, tags, captions and
section labels `xs`; `2xs` is the count badge only.
Prefer the `Text` component's `variant` (and `size` prop for scale steps) over raw classes.

**Fonts are never in this repo.** `onli-ui` is public, so it holds no font file of any kind; it
only names the families (`fontFamilies`, `webFontFamilies`) and their weights (`fontWeights`).
The files live in each private consumer (`onli-app/public/fonts/`, `onli-admin/public/fonts/`).

## Shape, elevation, layout

- Spacing (`spaces`): 8, 12, 16, 20 and 24 first; 2, 4, 6, 10 and 14 inside a component; 32, 40 and
  48 between parts of a page. Icons (`iconSizes`): 14, 16, 18, 20, 22, 24, 28. Both are what the kit
  and onli-app draw with. Neither is in the Tailwind preset, whose own scale has other steps too:
  which goes where is `RULES.md`, and `@onli/ui/rules` finds what is off them.
- Radii (`radii` in `src/tokens/shape.ts`): `none` 0, `sm` 8, `md` 12, `lg` 16, `xl` 24, `full`.
  `full` for controls, chips, tags, pills and avatars; `xl` for cards and dialogs; `lg` for the
  tiles, media and panels inside a card and for menus and popovers; `md` for a text field. The
  Tailwind 3 preset replaces the radius scale with exactly these (`theme.borderRadius`, not
  `extend`), and `theme.css` clears Tailwind 4's (`--radius-*: initial`) and declares `sm` to
  `xl`, beside its static `rounded-none` and `rounded-full`. The web panels use `rounded-full`
  only, so the steps change nothing there.
- Shadows (`shadows`): `card` (`0 1px 2px` black at 6%, the segmented indicator), `pop`
  (`0 8px 24px` at 12% with `0 2px 6px` at 6%: menus, popovers, dialogs, the floating Write
  button) and `float` (three layers, 8% to 14%: the dock). No card carries a shadow at rest.
  Hover shadows: `hover` (`0 1px 2px` at 6% with `0 6px 18px` at 9%: a tile that is one link
  lifting off the paper), `pill-ink` and `pill-brand` (`0 2px 8px`, black at 22% / Club Blue at
  32%, under a black or a blue pill) and `none` (a hover's shadow taken away again pressed). A
  shadow is never named after a colour: `shadow-ink` would also compile as Tailwind's
  shadow-colour utility and turn the shadow solid. They replace Tailwind's shadow scale. A menu or popover has a hairline `border-line`, never a black edge.
- Widths: `max-w-reading` 760 (the single content column on every screen), `max-w-modal`
  440 (auth column, picker overlays), `w-sidebar` 264, `w-rail` 300, `max-w-shell` 1384 (the
  block's cap below `lg`). onli-app's desktop shell works its own widths out in `useShell()`
  (onli-app/docs/ARCHITECTURE.md): orbs 76, main 600, desk 340, 40px apart. Breakpoint for the
  desktop shell: `lg` (1024px).

## Motion

Source: `src/tokens/motion.ts` (`tokens.motion`, also in `@onli/ui/tokens`). The preset turns
the durations into `duration-*` classes and the curves into the `ease-*` ones, so a component
never writes a millisecond or a bezier inline; reanimated code takes the same numbers from the
module (`Easing.bezier(...motion.curve.out)`).

| Class / token | ms | For |
|---|---|---|
| `duration-press` | 120 | Press feedback — the scale dip and colour change under a finger |
| `duration-fast` | 160 | Something settling in place: a label colour, the end of a crossfade |
| `duration-base` | 200 | The default for anything that travels (the segmented indicator) |
| `duration-screen` | 240 | Screen-to-screen transitions |
| `duration-drawer` | 260 | Drawers and sheets |

| Class | Curve | For |
|---|---|---|
| `ease-out` | `0.23, 1, 0.32, 1` | Entrances and feedback. Also what the bare `transition` utility uses (`transitionTimingFunction.DEFAULT`) |
| `ease-in-out` | `0.77, 0, 0.175, 1` | Movement from one place on screen to another |
| `ease-drawer` | `0.32, 0.72, 0, 1` | Sheets and drawers |

`motion.spring` (`bounce` 0.35, `response` 0.4 s) is the one spring, for what moves from one
place to another and lands with a bounce: the app's dock and every `Segmented` thumb (2026-12-14).
It runs 7% past its mark, gets there in 190ms and settles by 640ms; components take it as
`SPRING` (COMPONENTS.md → SpringView), never as a class.

**Animate transform and opacity only, never `ease-in`, nothing over 300ms.** Width, height,
padding and colour changes cost a layout pass on every frame, on the main thread a page opening
at that moment holds: something that changes width as it moves, a switch's thumb, is drawn in
pieces that each scale and slide (`SpringPill`). `ease-in` starts slow and ends fast, which reads
as the interface hesitating; entrances and feedback are `ease-out`, movement is `ease-in-out`.
Anything longer than the drawer is something the person is waiting on rather than watching; the
spring's move is done within 300ms, and only its last ripple settles after.

Every animation is gated on `useReducedMotion()` (see `docs/COMPONENTS.md`): the end state
still applies, it just arrives without the travel.

The `duration-*` and `ease-*` classes are preset (Tailwind 3 / NativeWind) vocabulary. Tailwind 4
consumers keep Tailwind's own easings for now and should read `motion` from `@onli/ui/tokens`
when they need these values.

## Consuming

- **onli-app** (Tailwind 3 / NativeWind): `presets: [require("@onli/ui/tailwind/preset")]`
  in `tailwind.config.js`. The app registers the six families under their token names
  (`NibPro_400Regular` … `BleurNeue_700Bold`) itself: through expo-font on native, through
  `@font-face` in its `public/index.html` on the web (see its `docs/ARCHITECTURE.md`).
- **onli-admin / landing** (Tailwind 4): `@import "tailwindcss";` then
  `@import "@onli/ui/css/theme.css";`, `@import "@onli/ui/css/fonts-web.css";`, and
  `@import "@onli/ui/css/base.css";` — in that order — plus its own `@font-face` rules for
  `Nib Pro`, `Garet` and `Bleur Neue`.
- **onli-server** (email templates): `@onli/ui/tokens`, the generated plain ESM: the token maps
  plus `fontWeights` and `webFontFamilies`.
- **Logo**: `@onli/ui/logo` — `logoSvg(tone)` for `SvgXml` (the RN `Wordmark` uses it) and
  `logoDataUri(tone)` for a web `<img>`, with `LOGO_ASPECT` (see `docs/COMPONENTS.md`).
- **Brand art**: `@onli/ui/brand-art` — `gridSvg(color)` and `GRID_ASPECT`, drawn in the app by
  `BrandArt` (see `docs/COMPONENTS.md`).
- **css/fonts-web.css** (GENERATED, web consumers only): the family tokens name
  weight-specific families (`Garet_480SemiBold`) that only a native font registry or the app's own
  `@font-face` rules provide, so on a Tailwind 4 web consumer they would resolve to nothing.
  This file re-points the six family tokens at the three real families from `webFontFamilies`
  (`"Nib Pro", Georgia, serif`; `"Garet", ui-sans-serif, system-ui, sans-serif`;
  `"Bleur Neue", "Garet", sans-serif`) and applies each token's weight to its class
  (`.font-display` 400 … `.font-tag` 700) as base-layer rules, because Tailwind v4 has no
  `--font-*--font-weight` modifier. The class vocabulary is unchanged — weight utilities stay
  banned in web consumers too. The consumer declares the three `@font-face` families itself;
  the file's header comment names them.
- **css/base.css** (GENERATED, all web consumers): shared base styles — the app-wide
  thumb-only scrollbar treatment (a square thumb), and the keyboard focus ring
  (`:focus-visible`, a 2px `focus` outline offset 2px) inside `@layer base`, so a consumer's own
  rule (a field that drops the ring for its border) wins over it. Token hexes are baked in so it
  works under any Tailwind version. onli-app imports it in `app/_layout.tsx` (web no-op on
  native); onli-admin `@import`s it in `src/index.css` after tailwindcss. A consumer whose base
  styles are unlayered (Tailwind 3, onli-app) keeps its own `:focus-visible` rule, because the
  layered one loses to preflight's `:-moz-focusring` there.
- **css/panel.css** (hand-written, the web panels only): imported last, after `base.css`.
  The panel kit's easing, animations and keyframes, the `dialog-open` variant and the base
  layer, plus `@source "../panel"` so the panel's Tailwind scans `src/panel/` (see
  COMPONENTS.md → Panel kit).
