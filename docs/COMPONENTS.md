# Components (`src/native/`)

React Native + NativeWind, shipped as TS source. `className` (where offered) is for
margins/layout tweaks only — visual identity stays inside the component. Avatar, Icon, Ring
and ClimbChart take no `className`.
Import from `@onli/ui`.

Shape is pills and circles (BRANDING.md §11.1): buttons, icon buttons, chips, tags, the
segmented track and icon tiles are round (`rounded-full`), cards `rounded-xl` (24) with no border,
a text field `rounded-md` (12). Menus, popovers and the app's question dialogs (confirm, picker)
are `lg`; the compose and edit-post sheet is `xl` (BRANDING.md §12.5).

The class recipes the pressables share are named once in `src/native/recipes.ts` and exported
from `@onli/ui` for the app's own pressables (Hover and press, below). Every class stays whole in
the text: consumers' Tailwind scans the kit's source as text, so a class built from fragments would
never compile. A recipe may join whole classes or other recipes (`GHOST` is `GHOST_REST` and
`GHOST_HOVER`).

## Hover and press
The system of BRANDING.md §13.1 (mock-up `brand-mockups/climb-next/hover.html`): a hover ADDS
something (the brand's pale blue, an edge, a lift) and never fades or greys, and every state reads
on white and on paper. `hover:` is web only (Tailwind's `hoverOnlyWhenSupported`); touch keeps the
press states. Press goes one step deeper and dips the control (97% unless the table says
otherwise). Focus is the 2px Club Blue ring of `base.css` / the app's `global.css`, 2px outside;
rows inside a card draw it 2px inside (`focus-visible:-outline-offset-2`), black and photo planes
draw it `focus-on-ink`, Club Blue planes white (`outline-on-brand`). A hover that moves something
is `motion-safe:`, so reduced motion keeps only the colours. Disabled never uses opacity: the
paper fill inside a `line` edge and a muted label, no hover, no press. Nothing uses `hover:opacity-*`.

**No pale blue on grey, and no grey on grey** (BRANDING.md §19, 2026-11-27). The pale blues
(`brand-faint`, `brand-subtle`, `surface-hover`, `surface-press`) have the paper's lightness, so on
`paper` or `surface-sunken` they vanish, and a grey block on a grey ground has no shape. Hence:
- A control straight on the paper takes a paper recipe (`PAPER`, `IconButton variant="paper"`,
  `Button` `secondary`), never `WASH`, `ROW` or `Button` `ghost`.
- Inside a white surface, a block that holds controls or coloured marks (a quoted post, the poll
  editor, an offer with a tile, a banner) is white on a 1px `line` edge, not a grey fill. A grey
  block holds only words, or is itself one control whose hover is `EDGE`.
- A share drawn in pale blue (a poll's result) sits on white, in `surface-press`.

| Kind | Rest | Hover | Press | Recipe / where |
|---|---|---|---|---|
| Row inside a white card (people, notifications, class and resource rows, settings, menu and popover rows, a picker's options) | none | `surface-hover` `#EBF2FE`; the row's glyph turns `brand`, the label stays `ink`, a grey glyph disc turns white | `surface-press` `#DCE8FD` | `ROW`; `ListRow`; the glyph from `isHovered(state)` |
| Selected or current row, option or orb drawn as a wash (Settings list, phone menu, a picker's chosen row, the class on show, the current orb, an onboarding channel picked) | `surface-press` `#DCE8FD`, one step deeper than a hover, label `brand-strong` at 480, glyph `brand` (an orb keeps its 2px `brand` ring) | no change | no change | `SELECTED`. `Segmented`'s black thumb stays as drawn |
| Quiet control inside a card (post actions, composer tools, round icon buttons on a card, the idle Top/New option) | transparent | `surface-hover`, glyph `brand`, text `brand-strong` | `surface-press` (icon buttons also scale .94) | `WASH`; `IconButton` `default`; `Segmented` |
| Round control straight on the paper (gear, menu) | transparent | white disc, 1px `line` edge, glyph `ink` | white, `line-strong` edge, scale .94 | `PAPER`; `IconButton variant="paper"` |
| White round button with an edge (a bar's back) | white, `line` edge | edge `ink` | edge `ink`, scale .94 | `IconButton variant="outline"` |
| White card with many targets on paper (a post), a paper field or link card on white (composer field, link card, a week's head, the Members page's follow tiles, a light banner's Pause) | no edge | inset 1px `line-hover` | inset 1px `ink-muted` | `EDGE` |
| A quoted post (white on a `line` edge inside a post) | `line` edge | edge `line-hover` | edge `ink-muted` | the app's `EmbeddedPost` |
| White tile that is one link, on paper (highlight chips, the batch page's tiles, pressable `Card`) | no shadow | `shadow-hover`, 1px up | no shadow, scale .995 | `LIFT`; `Card onPress` |
| Black pill | `ink` | `ink-hover` `#1F1F23`, `shadow-pill-ink` | `ink-press` (black), scale .97 | `INK_FILL` + `PRESS`; `Button variant="ink"`; Write |
| Blue pill | `brand` | `brand-strong`, `shadow-pill-brand` | `brand-deep`, scale .97 | `BRAND_FILL` + `PRESS`; `Button` `primary` |
| Ghost pill, chip, a poll's choice | white, `line-strong` edge | edge `ink` | `surface-hover` fill, edge `ink`, scale .97 | `GHOST`; `Button` `secondary`; `Chip` (`GHOST_REST` and `GHOST_HOVER`, its halves: a chip hovers only when it can be pressed); the app's `PollCard` |
| Danger pill | white, `danger` label, `danger-edge` | `danger-subtle`, edge `danger` | `danger-press`, scale .97 | `DANGER_FILL`; `Button` `danger` |
| White pill on blue or black | white | a 3px white halo at 30% | scale .97 | `Button variant="on-brand"`; the player's play |
| Orb | white, `line` edge | `surface-hover`, `brand-edge` edge, glyph `brand`, label `ink`, 2px up | `surface-press`, scale .96 | the app's `ChannelOrbs`, onboarding's channels |
| Dock item, controls on black or a photo | `ink-inverse-soft` on black | white at 12% (18% for the player's and viewer's glyph buttons), glyph and label white | white at 20% (30%), scale .97 | the app's `Dock`, video player, photo viewer, cropper |
| Text link | as drawn | `brand-strong` and a 1px underline 3px below; a chevron steps 2px on | `brand-strong` | `LINK_TEXT` on the label, `group` on the pressable |
| A name or a post's time | as drawn | underline only | | `NAME_LINK` |
| Photo, poster, link-card picture | scale 1 | the picture 1.03 inside its frame, over `base` (200ms) | 1.01 | `PHOTO_ZOOM` on a view round the image, `group` on the pressable |

`isHovered(state)` reads react-native-web's `hovered` from a `Pressable`'s state (never set for
touch, never on native): pass a function as the pressable's children when a glyph or a label has
to change colour, since a lucide glyph takes its colour as a prop, not a class.


## Text
`<Text variant tone size className …TextProps>` — caps OS font scaling at 1.3× for chrome
and 2× for `selectable` user content (`maxFontSizeMultiplier` overrides). Controls use
`min-h-*`, never `h-*`, so scaled text never clips.
- `variant`: `display` (Nib Pro 400, `5xl`, tracking `-0.96px`: hero headlines), `title` (Nib
  Pro 400, `2xl`: page and section titles), `heading` (Garet 480, `lg`: card headings),
  `subheading` (Garet 480, `base`: a member's or a course's name, emphasised UI), `body`
  (default, Garet 400, `base`, 14px), `body-sm` (`sm`), `label` (Garet 440, `sm`: forms, tabs),
  `caption` (`xs`, 12px, defaults to muted tone). Only `display` carries tracking. No Garet is
  set above 480 (TOKENS.md → Typography).
- `tone`: `default | secondary | muted | inverse | inverse-muted | brand | brand-strong |
  on-brand | danger` (`inverse-muted` is secondary text on black).
- `size`: a type-scale step (`2xs`…`5xl`) that replaces the variant's size — e.g.
  `variant="body" size="sm"` for a dense row. Prefer this over a `text-*` class in
  `className`.
- Non-selectable by default (UI chrome must not highlight on click); pass `selectable` on user
  content — post bodies, comments, bios, descriptions.
- Overrides are safe: when `className` sets a font (`font-*`), a size (`text-sm`, `text-[15px]`…),
  a color (`text-brand`…, including `text-rarity-*`, `text-rank-*`, `text-heat-*`) or tracking
  (`tracking-*`), the variant/tone class for that group is dropped, so the caller's class always
  wins regardless of stylesheet order. A breakpoint class (`lg:text-5xl`) is not an override:
  it sits in a media query, which follows the base classes and wins where it applies.

## Button
`<Button title variant size icon iconPosition loading progress disabled …PressableProps>`
- A pill (`rounded-full`), label in Garet 480 (`font-body-bold`) at `sm`. `variant`: `primary`
  (brand fill, white label), `secondary` (the ghost pill: white on a 1px `line-strong` edge that
  turns `ink` under the pointer, a black label), `ink` (the black pill, white label: the batch
  page's Continue), `ghost` (transparent, the pale blue wash under the pointer, brand label),
  `danger` (white on a `danger-edge` line, danger label; the red wash under the pointer),
  `on-brand` (white fill and an ink label, for a blue or black surface; a white halo under the
  pointer and a white keyboard focus ring, `focus-visible:outline-on-brand`, since the brand
  ring does not show on the brand). Each variant's hover and press are the table in Hover and
  press. `disabled` draws the paper fill inside a 1px `line` edge (an inset ring, so the size
  never changes; without it a disabled button on the paper lost its shape) and a muted label with
  no hover and no press, never a fade; a disabled `ghost` has no shape to keep, so it is its muted
  label alone. On the web a `sm` or `md` button's tap area reaches 44px through `HIT` / `HIT_MD`
  (recipes.ts), an invisible `::after`, since react-native-web ignores `hitSlop`. `tool` is a ghost in a row of tools inside a card:
  10px sides, so a row at `-ml-2.5` has its first glyph under the words above and its wash 6px clear
  of a card's 16px padding. `loading` keeps the variant's look under its spinner. `size`: `sm` (28px, `px-3`), `md` (36px, `px-4`), `lg` (40px, `px-5`).
- `icon` takes a lucide icon component, before the label, or after it with `iconPosition="end"`
  (an arrow that points onward: the hero's Continue). Web gets hover states; all get pressed
  states.
- `loading` hides the label and stands a spinner over its place, so the button never changes size
  (it shrank to the spinner until 2026-12-23). The change is visual only: the button keeps `title` as its
  accessible name and reports `busy`, so assistive tech never hears an unnamed control.
- Pressing dips the whole button to 97% over `duration-press` alongside the colour change.
- A `title` whose numbers alone change ("Resend in 29s") is one label counting, and does not dip.
- Any other `title` that changes on a mounted button (Join → Leave) crossfades instead of snapping:
  the icon and label sit in a reanimated view that dips to 40% and comes back. Never on mount,
  and skipped under `useReducedMotion()`. That view carries the icon/label gap as a number —
  NativeWind drops a `className` on an animated view, so the gap cannot be a class. The dip
  is one keyframe animation through reanimated's CSS API (a two-step dip as a transition
  would need two style commits), and the view is keyed by a dip counter because a CSS
  animation only replays when its name changes or the view remounts.
- `progress` (0–1) turns the button into its own progress indicator: a `brand-subtle` fill
  grows behind the label from its left edge (a `scaleX` transition over `fast`, by `transform`
  so a busy page cannot stall it; none under reduce-motion), the button
  is busy but not dimmed, and label changes do not dip, because a percentage that ticks is one
  state, not a change of state. Used by the composer's video button while a clip is prepared
  and uploaded.

## IconButton
`<IconButton icon accessibilityLabel size box variant …>` — a round button, 32px (`box="sm"`,
the default) or 40px (`box="lg"`: the top bar's gear), with 6px of tap area round it (`HIT_ROUND` on the web, `hitSlop` on native), so the small one's
target reaches 44px. `size` is the glyph's. `accessibilityLabel` is **required**: the glyph is the
only content, so the label is the button's whole name to a screen reader ("Back", "Search",
"Close"). `variant` says where it sits (Hover and press): `default` (inside a white card or a
menu: the pale blue wash, the glyph turning `brand`), `paper` (straight on the paper: a white
disc with a `line` edge, the glyph turning `ink`), `outline` (the white round button with a
`line` edge, a bar's back button, whose edge turns `ink`) or `primary` (brand fill + on-brand
icon, e.g. a send button). Pressing dips it to 94%. Disabled is never a fade: the glyph turns
`ink-faint` (a `primary` button the paper fill and an `ink-muted` glyph), with no hover or press.

## Card
`<Card padded onPress className>` — a white card with 24px corners (`rounded-xl`), no border and
no shadow (white on the paper is the card), that clips children (`overflow-hidden`) to its
corners. `onPress` makes it a tile that is one link (`LIFT`): under the pointer it rises 1px on
`shadow-hover`, and pressed it drops back and dips to 99.5%, not the controls' 97%, since a card
is up to 760px wide. It takes the `button` role; pass `accessibilityRole="link"` when the card
navigates. `padded` (default) = `p-5`.

## Avatar
`<Avatar name imageUrl size rankStep ImageComponent>` — round; sizes `xs`24 `sm`32 `md`40
`lg`64 `xl`96, or px for a slot the steps do not fit (the dock's 28). `rankStep` (1 to 6) adds
the rank ring: 2px in that rung's `rank-*` colour, its outer edge 4px outside the photo, hidden
from assistive tech (the rank is named in text elsewhere). Only the signed-in member's own
avatar wears it (BRANDING.md §11.1): the dock's Profile and Home's composer.
With no photo it falls back to one neutral person glyph (sunken disc, `ink-faint` figure),
the same mark for every member: a placeholder should read as "no photo yet", not as an
identity, and a feed of coloured monograms competes with the members who did upload one.
Both forms are an `image` named after the person. Pass expo-image's `Image` as
`ImageComponent` in the app for caching/transitions; it receives `accessibilityLabel` and
must forward it.

## Chip
`<Chip label selected inverse onPress>` — a topic, skill or filter, and so round
(`rounded-full`), 32px tall, the label Garet 440 at `sm`. Unselected: white with a 1px
`line-strong` border whose line turns `ink` under the pointer, and the pale blue wash pressed (the
ghost pill's hover). Selected: an `ink` fill with a white label, plus a check glyph, so colour
is never the only cue, pure black pressed; both states carry the 1px border, so selecting never
shifts a neighbour. `inverse` is the
unselected look for a black surface (the photo cropper's ratios): a white-at-40% outline, a
white label and a white wash at 12% on hover, 20% pressed. Pressable chips report `selected` state and carry
8px hitSlop.

## CountBadge / Tag
`<CountBadge count>` — unread counter: a round `brand` fill with white Garet 440 digits at
`2xs`, at least 17px, caps at 99+, renders nothing at 0. Hidden from assistive tech: put the
count in the label of the control it decorates ("Notifications, 3 unread"). The dock's
Activity uses it.
`<Tag label tone size>` — a round label (`rounded-full px-2 py-0.5`) in sentence case, Garet 440 at
`xs` (12/16, about 20px tall), never selectable, one to three words. `size="sm"` (2026-12-12) is
for a tag beside a smaller name, a quoted post's byline (14px name, 12px channel and time): `px-1.5
py-px`, the label at `2xs` (11/14), about 16px tall; `md`, the default, is the size above. Tones: `neutral` (default:
`surface-sunken` fill, `ink-secondary` text — every status: Cancelled, PDF, and a member's rank
on a byline),
`brand` (brand fill, white — Mentor, Ready, a count) and `ink` (black fill, white — Team, a
batch's name). A badge's rarity is the grey edge of its circle (onli-app's `BadgeGrid`), never a
tag. It holds itself to the start (`self-start`) so it never stretches in a column; in a row beside
something taller (a 30px rank emblem, a section heading) pass `className="self-center"`, or it sits
at the row's top (onli-app's profile card and Your notes, 2026-11-27).

## Input
`<Input label helper multiline …TextInputProps>` — a white field with 12px corners, 1px
`line-input` (grey-600) border; focused, the border and a 1px inset ring are Club Blue, a 2px
blue edge (the app's `global.css` drops the outline ring on fields), `px-3 py-2`, Garet `base` text, a
`label`-variant label in the default tone above and a helper line below. Its edge and focus are
every text box's, pill or rectangle (BRANDING.md §16): a box that holds its own field and tracks
the focus (a search pill, a growing comment box) uses the recipes `FIELD` and, while it has the
caret, `FIELD_FOCUSED` instead. `label` doubles as
the accessible name (pass `accessibilityLabel` to override). There is no error prop: errors
go in a `FormError`. `multiline` gives 120px min height, top-aligned.

## Divider, Skeleton
`<Divider/>` — hairline. `<Skeleton className="h-4 w-40"/>` — pulsing square placeholder
block; pass `rounded-full` for an avatar circle.
The classes sit on a plain `View` wrapping the animated fill — NativeWind does not interop
reanimated's `Animated.View`, so a `className` there would be dropped. The pulse is an
infinite keyframe animation through reanimated's CSS API (700ms each way, `ease-in-out`): a
loading indicator, so it is exempt from the token durations. Reduced motion drops the
animation and holds it at a flat 0.75 opacity.

## ListRow
`<ListRow title subtitle left right chevron dense inset onPress accessibilityRole>` —
settings/notification style row. `dense` is the compact variant (rails, secondary lists):
tighter padding, label-weight two-line title, caption subtitle, 16px chevron. With `onPress`
the row is a `button`; pass `accessibilityRole="link"` when it navigates. `subtitle` is a
string or a node: a node goes under the title as it is, for a line of icon + value facts.
`inset` is a row in a white card's list: 6px sides, so in rows 14px from the card's edge its content
starts 20px in, under the card's title (BRANDING.md §26).
Pressable, it wears `ROW`: the pale blue wash under the pointer, `surface-press` pressed, its focus
ring inside the row. `left` is a node, or a function of whether the row is lit (under the pointer
or the finger) for a glyph that turns `brand` then (`tone={lit ? "brand" : "ink-secondary"}`, or an
`IconTile` with `tone={lit ? "hover" : "neutral"}`).

## Segmented
`<Segmented options value onChange variant>` — a switcher on a round track. `variant`:
`default`, a white thumb on a sunken track; `pill` (Top and New on Home and a channel,
BRANDING.md §11.2 and §11.11, and every filter of §12: a profile's panes, Followers / Following,
Activity's filters, Search's scope), a white track on a 1px `line` edge, 36px tall, with a black thumb
and labels in Garet 480 at `base`, `ink-secondary` idle and white on the thumb. An option's
`icon` (a lucide glyph, 16px) leads its label: Top's flame and New's clock from `lg`. Every
switch in the app is `pill`: an option you pick is selected in black (BRANDING.md §16; the Club
Blue `brand` look of §14 is gone). `small` sets a `pill` toggle's labels at 13px with 12px sides
(the same 36px height), for a toggle in a narrow card. `from` is where the thumb stands as the
switch is first drawn, springing to `value` from there: for a switch whose options are pages, each
with its own switch, it is the option the member came from (2026-12-28, onli-creators
`src/lib/tab-move.ts`). What is `selected` is `value` from the first frame.
Exposed as a `tablist` of `tab`s with the active one `selected`. An option's `count` is a quiet
round tag after its label (Notes 3), never a blue one, since blue and red counts mean unread:
`surface-sunken` with `ink-secondary` text on an idle option (8:1), white text on a 20% white
wash over the black thumb on the selected one (10:1). A label never carries its count after a
separator. An
idle option under the pointer or the finger wears the pale blue wash with its label in
`brand-strong` and its glyph in `brand`; its focus ring is drawn inside it.

One round thumb (white on `shadows.card`, or black for `pill`) **springs** between the options
rather than each option re-colouring: a `SpringPill` under the labels (below), on the same
spring as the app's dock (2026-12-14, Himanshu: "our tabs should have this as well", as coherent
as possible), by `transform` alone, so a pane rendering as it switches cannot stall it. Its end
in front overshoots as far as the row leaves it, so none at the first and last options, and its
end behind sinks at most half the option's side into it (8px, 6 for `small`; `pillKeeps`). Each
option reports its box through `onLayout`; the thumb is not drawn until the selected option's
first measurement (so it never flashes at x=0), and until then that option draws its own thumb,
so the first frame already shows what is selected (the dock does the same). Only a change of
value moves it: the first placement, a re-measure after a resize and any change under
`useReducedMotion()` put it where it belongs at once. The option it is on and the one it left
are kept (`track`), and a second change before the spring has settled starts from where the
thumb is. Only the labels change colour on their own (`default`, black, on the white thumb,
`inverse` on the black one ↔ `muted`).

The padding lives on an outer view and the options on an inner one with none. Yoga positions
an absolute child from its parent's *border* edge while the web positions it from the *padding*
edge, so a padded parent would put the indicator 4px off on one of the two platforms; with no
padding between them, the indicator and the measured x share one origin everywhere.

## SpringView, SpringPill
The one spring (`tokens.motion.spring`, TOKENS.md → Motion) and what moves on it, by `transform`
alone. `<SpringView x sx spring moving from …ViewProps>` is a view placed by `translateX` and
`scaleX` (about its centre) that springs to a new place when `moving`, otherwise is simply there.
`spring` is `SPRING.settle` (the whole spring: there in 190ms, 7% past, settled by 640ms),
`SPRING.arrive` (the same, cut where it first gets there, for what keeps pace with something on
`settle` but must not pass its mark) or `springKept(keep)` (`settle` keeping `keep`, 0 to 1, of
its overshoot). On native it is reanimated's CSS transition, run off the JS thread. On the web
(`spring-view.web.tsx`) it plays the move as a Web Animation of `transform` through the spring's
97 sampled points, each stretch linear, which Chrome and Safari both run on the compositor: a CSS
`linear()` timing function would do in Chrome, but Safari runs it on the main thread (WebKit bug
312407), where a page rendering at that moment would stall it. A move begun before the last has
ended starts from where that one has the view, read from its clock; `from` (web only) starts it
from somewhere else.

`<SpringPill left right height color moving keeps shadow>` is a pill drawn as `SpringView`s: two
round ends, each on its own curve (`keeps`, from `pillKeeps(from, to, end, SPRING_OVER, pad)`:
the end in front keeps the overshoot its row leaves room for, the end behind sinks at most half
its new place's `pad` into it), and two pieces reaching from each end's centre toward the other's
(`pillReach`, three quarters of the way), so they always meet and neither passes the other end's
centre. Drawn from the top left corner of the view it is in, taking no taps. `Segmented`'s thumb
and the app's dock pill from `md`; the app's phone dock draws its own pieces with `SpringView`,
since its pill keeps pace with a dock that changes width.

The geometry is framework-free in `src/spring.ts` (`@onli/ui/spring` too, for tests that cannot
load React Native): `springCurve`, `capOvershoot`, `springAt`, `stretchTo`, `pillReach` and
`pillKeeps`, covered by `bun run test`, which moves a pill over every pair of places in a dock's
row and two switches' and over a second move taking over from the first, and checks it stays in
its row, whole, clear of what its place holds, and lands.

## EmptyState
`<EmptyState icon title message action>` — centered; the icon sits in a 64px `neutral`
`IconTile`, the title is the `heading` variant, `action` slot for a Button.

## Icon
`<Icon icon={Home} size tone strokeWidth fill>` — lucide wrapper wired to semantic colors
(default 1.75 stroke, lucide's own round caps and joins). `fill` takes a semantic color for
filled glyphs (liked heart, streak flame); omit it for the default outline.

## IconTile
`<IconTile icon size iconSize tone strokeWidth fill>` — a round glyph holder (rail
icons, notification glyphs, empty states, play overlays). `size` is the tile's side in px
(default 40); the icon defaults to ~45% of it. Tones: `neutral` (default: `surface-sunken`
fill, `ink-secondary` glyph), `brand` (`brand-subtle` fill, blue glyph), `solid` (blue fill,
white glyph), `danger` (`danger-subtle` fill, danger glyph), `overlay` (scrim over media, white
glyph), `hover` (a `neutral` tile inside a row under the pointer: white fill, blue glyph). A tone
is added only when a screen needs one.

## SectionLabel, SectionHeading
Two of the app's four heading styles (BRANDING.md §16; the page title and the card title are the
app's own `HeadingRow` and `PanelTitle`).
`<SectionLabel className>` — a group label over a run of rows or settings (a list's day, a
sidebar group, "On this device"): sentence case, Garet 480 at `sm` (13/18), `ink-muted`.
`<SectionHeading className>` — a section on the paper ("Course content", "Directory"): Nib Pro 600
at `2xl` (22/28).
Both are exposed as a level-2 heading (`accessibilityRole="header"`, `aria-level` 2 on web, one
shared set of props) so screen readers can jump between sections, and both carry no margins;
spacing belongs to the layout around them.

## FormError
`<FormError message tone size card className>` — a form's error or status line. Renders nothing
while `message` is empty; when it appears it is a live region (`role="alert"` / `aria-live`
on web and Android) and is announced on iOS via `announce()`. `tone="status"` for
confirmations ("Copied", "Saved"). Use it for every inline error instead of a red `Text`.
- `card` renders the message as a notice card (icon + text on `danger-subtle`, or
  `surface-sunken` for `status`, radius 16 like a tile inside a card) for errors that sit beside the content they concern rather
  than under a field.

## announce, currentState, headingLevel, useReducedMotion (`@onli/ui`)
`announce(message)` speaks a message on iOS VoiceOver (no-op elsewhere, where live regions
do the job). `useReducedMotion()` reports the OS / browser reduce-motion setting and follows
changes; `Skeleton`, `Segmented` and `Button` use it, and any consumer animation should. What
it turns off is the travel, never the end state: the segmented indicator still lands on the active
option, the button label still changes — they just stop moving to get there. Durations and
curves come from `tokens.motion` (`docs/TOKENS.md`).

All three animate through **reanimated's CSS API** — `transition*` / `animation*` keys on an
`Animated.*` style, with `css.keyframes(...)` for keyframe sets — rather than shared values
and `withTiming`. On web that becomes real CSS the browser runs off the main thread; on
native it feeds reanimated's own driver. Reduced motion is still ours to honour: it removes
the `animationName`, or sets the transition duration to 0. Keyframe blocks are typed with
`KeyframeStyle` from `src/native/keyframes.ts` (internal, not exported): `ViewStyle` minus
React Native's own string `animationTimingFunction`, which collides with reanimated's. The
token curves as reanimated timing functions are `src/native/easing.ts` (internal too).

`currentState(on)` marks the current one of a set of links or buttons; spread it onto the
pressable: `aria-current` on the web, where `aria-selected` is only valid on tabs, options and
grid rows, and `selected` on native. The app's rows and orbs use it.

`headingLevel(level)` (1 to 3) is a heading's role and level; spread it onto a `Text`:
`accessibilityRole="header"` and `aria-level`, which RN's types lack and react-native-web renders.
`SectionLabel` and `SectionHeading` use it at 2, and every other heading the app draws uses it.

## Spinner
`<Spinner size tone className>` — brand-colored ActivityIndicator (`large` by default) so
screens never reach into tokens for the color.

## SpectrumLine
`<SpectrumLine angle className>` — a view filled with the brand spectrum from
`tokens/colors.ts` along `angle` (CSS degrees: 90, the default, left to right; 180 top to bottom;
any other for a diagonal), laid across its own box so it ends in Club Blue, sized by `className`
(the certificate band's 4px edge, a video's played part through its
`SpectrumFill`, a course's road at 180, and the first-run screens' window at 160), hidden from assistive tech. Progress
moments and the brand's own art only, never behind body copy. The gradient is written once, here, as a style rather than a class:
`backgroundImage` on the web (react-native-web hands an unknown style key to CSS) and
`experimental_backgroundImage` on iOS and Android, which React Native draws on the New
Architecture. No SVG gradient, so no document-wide id. `gradientStyle(image)` is that style for
any other gradient (onli-app's banner veil), so the platform split is written once.

## Ring
`<Ring size stroke value onColor>{children}</Ring>` — a progress ring (`ringArcs` in
`src/progress-art.ts`): a `surface-sunken` track (with `onColor`, for a ring on a photo or a
colour, `ink-inverse` at 26%) and, clockwise from the top to `value` (0 to 1),
the filled part as 48 short arcs per turn, each stroked in the spectrum at its share of the whole
turn (`spectrumAt`), so the colour runs along the arc, with round caps at both ends short of a
full turn. `stroke` defaults to 4. `children` sit in its centre (the streak's day count).
Decorative; the parent names what it measures. The desk's streak draws it at 76; Home's banner
carousel draws the course slide's at 84 (60 on a phone), stroke 7, `onColor`.

## ClimbChart
`<ClimbChart step fraction names rankKeys width accessibilityLabel>` — where the member stands on the
six-rung ladder, not a history (BRANDING.md §11.5; `climbGeometry` in `src/progress-art.ts`):
`width` by `CLIMB_HEIGHT` (190, exported for a loading outline). Six dotted `line-strong` guide lines, evenly spaced from Beginner (16px over the
bottom) to Master (14px under the top), each with the rung's hexagon emblem (`rankKeys`, Beginner
first; 28px, BRANDING.md §17) centred 20px left of the name and the rung's name (`names`, Garet
`sm`, `ink-muted`, the member's own in ink at 480) in the right 100px: the emblem at full strength up
to and including the member's rung and at half strength above it, so the ladder shows what each
rung looks like (it was a 10px ring in the rung's colour, which told a member nothing about what a
rung was; 2026-11-27, his words: "nobody knows what emblems mean"). The guide lines stop 18px short
of an emblem's centre.
A smooth rising area (one cubic whose control points lie between its ends, so it only climbs)
runs from the bottom left to "you are here", 10px short of the guide lines' end at the height
(step - 1 + fraction) / 5 of the span: the vertical spectrum at 55% (one `LinearGradient` in
user space from the Beginner line to the Master line, its id from `useId`), a 2px stroke in the
same gradient along its top, and a dot in the spectrum's colour at that height with a 2px white
edge. A black pill "You are here" (92 by 24) sits 12px left of the dot, centred on it, and the
percentage of the way to the next rung in Nib Pro 600 15px over the pill, or under it when there
is no room above; a Master's point sits on the top line with no percentage. The names, the pill
and the percentage are `Text` over the SVG, so they take the app's fonts. One `image` named
`accessibilityLabel` (the rank sentence).

## Wordmark
`<Wordmark size tone className>` — the logo: `logoSvg(tone)` from `@onli/ui/logo` drawn through
`SvgXml`. `size` is the logo's height in px of artwork: `sm` 24px, `md` 28px (default), or a
number for a slot the steps do not fit (the app's top bar, 21; a phone's header, 17; the
first-run screens, 20 and 24); the width follows from `LOGO_ASPECT`. `tone` is a logo colourway
(default `ink`; `ink-spark` in the app's bars and public pages). The accessible name
"Onli" sits on a wrapping `View`, never on the SVG. `className` is for layout only. Never
hand-build the logo or type "Onli" as one.

## Logo (`@onli/ui/logo`)
The supplied artwork (`Branding/Brand Assets/Logos/SVG/Artboard 1.svg`: the wordmark and the
spark), framework-free like `badge-art.ts`. `logoSvg(tone)` returns one SVG string;
`logoDataUri(tone)` the same artwork as a `data:image/svg+xml` URI for a web `<img>`, so a
panel never injects markup. The viewBox is the two paths' exact bounding box (curve extrema
included), not the padded source artboard, so a logo set 24px tall is 24px of artwork;
`LOGO_ASPECT` is its width over its height. Tones are the guideline's approved colourways,
added as they are used: `ink` (all black) and `ink-spark` (black with the blue spark). No
`<defs>`, no gradients, no ids, as for the badge and rank art.

## BrandArt
`<BrandArt tone className>` — the brand's curved grid from `@onli/ui/brand-art`, drawn through
`SvgXml` in one semantic colour (`tone`), as wide as `className` (or its parent) makes it, with
its height from the artwork's own aspect ratio. Decorative: hidden from assistive tech and from
the pointer, the props on a wrapping `View`. Position, width and opacity come from `className`
(the Learn hub's coverless course card lays it at 17% over `ink`).

## Brand art (`@onli/ui/brand-art`)
The supplied pattern (`Branding/Brand Assets/Elements & Patterns/SVG`): `gridSvg(color)` (the
curved grid, `Artboard 1.svg`) returns one SVG string of one path with a flat fill, the path data
copied byte for byte. No `<defs>`, no ids. `GRID_ASPECT` is its 1920×1080 viewBox's width over
height. The string is large (the path is 47 KB), so it is exported only here and drawn only
through `BrandArt`; `src/index.ts` never re-exports it. The pixel skyline and `Skyline` went with
their last user, the old black sign-in hero (BRANDING.md §12.10). The 3D renders (spark, trophy)
are raster and live in the consuming app, not here.

## Channel icons (`@onli/ui/channel-icons`)
A vendored 36-icon subset of [Twemoji](https://github.com/jdecked/twemoji) v17.0.3, exported
as `channelIcons` (name → inline SVG string), `isChannelIcon`, and `getChannelIcon`.

**Look a name up with `getChannelIcon(name)` (or guard with `isChannelIcon`), never by
indexing `channelIcons` directly.** Names come from the database, and indexing a plain object
with a prototype name such as `constructor` returns a function, not an SVG string — which is
exactly what crashed the medal builder once. Both helpers use `Object.hasOwn`, so an unknown or
prototype name is simply `undefined` and the caller falls back to the channel's initial. The
same rule applies to `badgeIcons` and `rankInsignia` below.

Flat multi-colour art, deliberately unlike the monochrome lucide icons used for navigation —
shape and colour together are what tell a channel apart from a nav row. Bundled SVG rather
than emoji characters, because emoji are font glyphs and their artwork changes with the
viewer's OS and browser.

Inline strings, not files: `react-native-svg`'s `SvgXml` takes a string, and onli-admin
renders the same markup on the web, so one representation serves both with no asset pipeline.
The whole set is ~38 KB.

Curated for legibility at 18px — detailed emoji collapse into a dark blob at that size (🛟
was cut for exactly this). Check any addition at 18px before adding it.

Regenerate with `bun run fetch-icons`. **Graphics are CC-BY 4.0; attribution is required and
lives in `NOTICE.md`.**

## BadgeMedal
`<BadgeMedal code icon rarity earned size accessibilityLabel />` — a badge. Pass
`accessibilityLabel` ("First post, uncommon badge") when it stands alone; omit it when the name
is rendered beside it and the badge is hidden from assistive tech.

**Two paths, one disc.** A badge in the seeded catalogue has its OWN DRAWING in
`@onli/ui/badge-art`, keyed by `code` (every per-course badge, `course_complete_<slug>`, shares
the mortarboard). A badge staff create later has no drawing and falls back to its lucide glyph in
the same disc, so a new badge sits in a row of drawn ones without looking like a different kind
of object.

**The disc is the rarity and it climbs the brand's blue** (BRANDING.md §17, 2026-11-27, after three
earlier versions): common is Club White (paper) with a hairline and a black drawing, uncommon a
pale blue (`brand-subtle`) with a Club Blue drawing, rare Club Blue with a white drawing, and
legendary the spectrum as a smooth gradient, top left to bottom right, red, orange, yellow, pink,
periwinkle, ending in Club Blue, with a black drawing. No tier is black: a black disc looked wrong
(his word, 2026-11-27), and nothing sits at the disc's corner. The gradient is 48 thin flat bands,
each a circular segment painted over the one before, which at the sizes a medal is shown at reads
as one smooth ramp and needs neither a gradient definition nor a clip. The kind of badge is carried
by the pictogram alone, as the brand's sub-brands are, never by a colour.

**No `<defs>`, no `url(#…)`, anywhere — a hard rule, not a preference.** A badge is drawn inline
in onli-app (many svgs in one document), as a data-URI `<img>` in onli-admin, and natively on a
phone. A gradient must be referenced by a document-wide id, and duplicate ids across inline svgs
resolve to whichever definition the document saw first — which is how an earlier gradient
version rendered filled on the own-profile screen and hollow on the public one, from the same
component with the same props. The rank insignia, painted entirely through such references, drew
nothing at all.

`earned={false}` renders the same drawing in the quietest grey inside a dashed empty circle, so
what a member is working toward is recognisably what they will get. The
fallback medal greys the same way.

Default `size` 40; onli-app's `BadgeGrid` draws an earned one at 64 and a locked one at 50
inside its progress ring; 32 is the smallest in use (the admin table), and the art holds at 28.

## Badge art (`@onli/ui/badge-art`) and brand pictograms (`@onli/ui/brand-pictograms`)
One drawing per badge code, plus `hasBadgeArt` (which onli-admin uses to tell staff their glyph
pick is unused). Where the brand already owns a symbol the drawing IS that pictogram: the nine
icons in Branding/Brand Assets/Elements and Patterns (plane, zigzag, sparkle, compass, arrow,
globe, clover, star, gem), the spark and the club's stacked ovals, held unchanged in
`brand-pictograms.ts` with each one's measured box and drawn by `pictogram(name, size, fill,
{ bold })`. `bold` fattens one by a same-colour round stroke: the brand's strokes are about 6% of
the box, which is 2px at 40px, so a badge read small asks for a little more. Only what the brand
has no symbol for (a bubble, a flame, a mortarboard, a clapper, a picture, a person, a heart,
brackets, and the 20 of 2026-12-22, BRANDING.md §27) is drawn new, in the same idiom.

Rules for adding one, all learned by drawing the sets and looking at them at 40px:
- **One bold subject**, one flat colour (`Art` takes the ink and nothing else).
- **Cut-outs are real holes** (`compound`, evenodd), never shapes painted in the disc's colour,
  because the disc behind may be paper, blue, black or striped.
- **Nothing thinner than ~2.4 units** (2px at 40px); anything under a pixel fuzzes.
- **Author in the 48-unit box, the subject inside 11 to 37**, then measure it: each drawing has a
  `FIT` entry (a scale and a shift) that puts the point halfway between its bounding box's centre
  and its centre of mass on the disc's centre and gives it a similar visual weight. Render the
  drawing, measure, and update the entry whenever a drawing changes (a triangle centred by its box
  looks high; centred by its mass it looks right).
- Never a gradient, `<defs>`, clip or `url(#…)`.
- Prefer a brand pictogram; draw new only when the brand has none. Never a robot (the guideline's
  avoid list) or other stock clip-art.
- A new code also goes in the test's list (`badge-medal-svg.test.ts`), which fails for a code
  without a drawing.

## Rank insignia (`@onli/ui/rank-insignia-svg`)
`rankInsigniaSvg({ rank })` — the emblem for a rung of the standing ladder as one SVG
string (undefined for a rung with no artwork). Since 2026-11-27 (BRANDING.md §17, from a
reference he found) it is a rounded, point-up hexagon: a lit rim, a soft top-lit face in the rung's
colour on the spectrum (`rank-1` yellow … `rank-6` Club Blue, the same as the climb chart and the
rank ring), the rung's brand pictogram embossed on it in white with a soft shadow, and a soft drop
shadow under the plate. The pictograms, from `@onli/ui/rank-art`, are the spark, arrow, clover, star,
globe and gem (the compass read as a no-entry sign at 24px). A hexagon, because a badge is a disc and
the two must not be mistaken for each other. Each pictogram is centred on the plate by measurement
(`FIT` in `rank-art.ts`, Rank art below). onli-admin's Levels screen and onli-app both draw it.
Hide it from assistive tech: the rung's name is always text beside it.

`<RankEmblem rank size accessibilityLabel />` (`src/native/rank-emblem.tsx`, exported from
`@onli/ui`) draws it in a screen: `rank` is the key, a key nobody drew renders nothing, and it builds
the markup once per instance (`useMemo`), so two on one screen never share gradient ids. onli-app
draws it beside a rank's name, keyed by the `rankKey` the server sends with that name: the
leaderboard, the profile header, the Members directory and the top members list (since
2026-11-27, his call), and the kit's `ClimbChart` puts one on each rung.

`rank` is the rung's **permanent key** (`beginner`, `enthusiast`, …), never its name:
Admin → Levels can rename a rung, and a rename must not swap or orphan its mark. A rung with
no artwork renders nothing, leaving the rank name standing on its own exactly as it did
before insignia existed.

**Gradients, with unique ids, and no filter.** Unlike a badge medal this emblem needs gradients, so it
carries a `<defs>` block. The rule the medal keeps (no `<defs>`, no `url(#…)`) exists because an
earlier gradient version used fixed ids: inline in one document, duplicate ids resolve to whichever
definition the document saw first, so the same emblem painted filled on one screen and not at all on
another. Here every call issues its own ids (a counter), so two emblems in one document can never
resolve to each other's, and a test checks it. It also uses no `<filter>`: react-native-svg does not
draw filters the way a browser does, so the soft shadows are stacked translucent hexagons and the
glyph's emboss is two offset copies at low opacity. Never reuse a returned string's ids by caching it.

**Do not draw it below 16px.** From 16 to 24 the shape and the colour carry it and the glyph is a
hint (the top members list draws it at 16, the Members directory at 18, a centred leaderboard row
at 20); it is clear from 36. It draws its own frame: never set it on a tile or a circle.

## Badge icons (`@onli/ui/badge-icons`)
A curated 48-icon subset of [Lucide](https://lucide.dev), exported as `badgeIcons`
(name → inline SVG string), `isBadgeIcon`, and `getBadgeIcon` (look names up through the
getter, as for channel icons). Every seeded badge has its own drawing, so its icon is only the
fallback a kit without that drawing shows; the spares let staff add a badge in the admin panel
without a deploy.

Monochrome stroke art, deliberately unlike the flat multi-colour channel icons: a badge's
colour is its rarity, so the glyph must not compete for it. `currentColor` is left in the
markup — `SvgXml` resolves it from its `color` prop, and onli-admin substitutes a hex before
building the data URI.

Built **offline** from the installed `lucide-react-native` rather than fetched, so the
artwork can never drift from the `lucide-react` copy onli-admin renders. Regenerate with
`bun run build-badge-icons`, then `bun run format` (the generated object literal is not
pre-formatted). ISC; attribution lives in `NOTICE.md`.

## Badge medal (`@onli/ui/badge-medal-svg`)
`badgeMedalSvg({ code, icon, rarity, earned })` returns the complete medal as an SVG string.
onli-app renders it through `SvgXml`, onli-admin through a data-URI `<img>` — one builder, so the
rarity staff pick in the panel is exactly what a member sees.

Geometry is a runtime module rather than a generated file because the colours are composed per
call; only the glyph paths are generated (`badge-icons.ts`).

## Rank art (`@onli/ui/rank-art`)
What `rankInsigniaSvg` (Rank insignia, above) draws with, in a 100-unit box with the hexagon
centred on (50, 50): `hexagon(radius)`, a point-up hexagon's corners as an SVG `points` list;
`rankPlate(key)`, the rung's five colours (the face's `light`, `base` and `deep`, the rim's
`rimLight` and `rimDark`); `rankGlyph(key, fill, { dy, opacity })`, the rung's pictogram painted
in `fill` and centred on the plate; `isRankKey`, own keys only, so `constructor` is no rung; and
the `RankKey` type. onli-admin's Levels screen uses `isRankKey` to say when a rung's key has no
emblem.

**Each rung is a different object, and nothing counts.** The six are the brand's own pictograms
(`brand-pictograms.ts`): the spark for Beginner, the arrow for Enthusiast, the clover for
Practitioner, the star for Specialist, the globe for Mentor and the gem for Master. An earlier
set made every rung the same laurel, fuller at each step, and neighbouring rungs could not be
told apart on their own, which is the whole job of an insignia; so the object changes from rung
to rung, never its density. No rung is "three of something": that is an ordinal in disguise,
which `onli-server/docs/PROGRESSION.md` keeps off the screen.

**Colour.** A plate's `base` is the rung's `rank-*` token, so the ladder's colour lives in one
place and an emblem matches the climb chart and the rank ring around a photo. `light`, `deep`
and the rim's two ends are picked by eye for each hue.

**Centring.** A pictogram is 38 units on its longer side, times its scale, and fattened by a
same-colour stroke 3.2 units wide (`pictogram`'s `bold`). `FIT` holds each one's scale and shift,
measured as the badge art's are: render it, find its bounding box and its centre of mass, and move
the point halfway between them onto the plate's centre, at a scale that gives the six a similar
weight. Measure again whenever a pictogram or its size changes.

## Panel kit (`@onli/ui/panel`)
The web panels' kit (onli-admin, onli-creators): plain React DOM components with Tailwind 4
classes, in `src/panel/`. `onli-app` never imports it, so Metro never sees it. Its CSS is
`@onli/ui/css/panel.css` (the motion tokens, keyframes, the `dialog-open` variant and the base
layer), which also names `src/panel/` with `@source` so a panel's Tailwind generates the
kit's classes.

| Module | Holds |
|---|---|
| `ui.tsx` | the components: `PageHeader`, `PageActions`/`HeaderSlot`, `Breadcrumb`, `Card`, `Table`/`Th`/`Td`/`Row`, `RowOpener`/`RowIdentity`, `Pager`, `Segmented`, `Tabs`, `Pill`, `MetaLine`, `Chips`, `Button`, `LinkButton`, `Field`, `WithUnit`, `Select`, `Checkbox`, `Switch`, `ArchivedToggle`, `Note`, `Stat`, `Thumbnail`, `Avatar`, `SvgImage`, `Facts`, `ItemList`/`Item`, `EmptyState`, `DetailFallback`, `PickList`, `FormFooter`, `DialogFooter`, `Spinner`, `ProgressBar`, `Modal`, `FormModal`, `Drawer`, `Menu`, the `useDialogFocus`/`useAnchoredPosition` hooks and the `inputCls`/`iconButtonCls`/`listIconButtonCls` class strings |
| `feedback.tsx` | `ConfirmProvider`/`useConfirm`, `ToastProvider`/`useToast` |
| `api.ts` | `api`, `ApiError`, `toApiError`, `apiUrl`, `APP_URL`, `PAGE_SIZE` (reads `VITE_API_URL` and `VITE_APP_URL` from the panel's env) |
| `query-client.ts` | `queryClient` (a 401 drops `["me"]` to null and the rest of the cache), `useMe<T extends Me>()`, `signOut`, `useApiMutation`, `apiMessage` |
| `format.ts`, `changes.ts`, `use-debounced.ts`, `emails.ts` | IST dates and times, `inr`, `plural`, `listFirst`; `changedFields`; `useDebounced`; `parseEmails`/`notEmails` |
| `upload.ts`, `uploads.tsx`, `encode.ts` | upload limits and the presign, PUT, complete path (`MediaRow`, `MediaStatus`); `UploadProvider`/`useUploads` and the tray; the in-browser video encode |
| `file-picker.tsx`, `upload-dialog.tsx` | `FilePicker`, `UploadDialog` |
| `shell.tsx` | `PanelShell` |

`@onli/ui/panel/encode` is the encoder alone, so a panel's test can mock the module
`uploads.tsx` imports.

The panel kit is not redesigned for the rebrand, only kept true to the tokens: every corner is
square (`rounded-full` stays only on avatars, round dots and the `Spinner` ring) but a text
box's: `inputCls` and `Select` have 12px corners (`rounded-md`), and `inputCls({ pill: true })`
is a search box's pill (BRANDING.md §21, 2026-11-30); and a
floating layer (menu, modal, drawer, toast, the upload tray) is edged in a 1px `border-ink`
instead of a shadow. With no shadow on its knob, a `Switch` is off on `ink-muted` (the white
knob on it is 5.7:1). The `accent` tones of `Pill` and `ProgressBar` keep their names for the
panels that pass them and draw in `ink`.

**`Pill`** never wraps (`whitespace-nowrap`): every pill in the panels is a short state, and a
wrapped one turns into a tall blob in a narrow table cell.

**`PanelShell`** is the sidebar (the logo as an `<img>` of `logoDataUri("ink-spark")`, nav,
the signed-in email and Sign out) and the main column. Its sidebar matches onli-admin's
(2026-12-10), the one place the kit is not square: a white aside with no line beside it, rows
40px pills 2px apart, the current row on the selected wash (`surface-press`) in `brand-strong`
with a `brand` glyph, the others on the pale blue wash under the pointer with the glyph `brand`,
and a `count` always a `danger` pill or dot. The logo is sized in CSS (`h-6 w-auto max-w-none`):
Tailwind's base `img { height: auto; max-width: 100% }` beats a `height` attribute, which left it
0 wide in the icon rail. The hairlines under the logo and above Sign out stay while the panel's
`PageHeader` still draws its own under the title. Sign-in, a "not authorised" screen and role gates stay with each panel's root. A panel
mounts `UploadProvider` (and with it the tray) only if it queues uploads: onli-creators does;
onli-admin, whose one file is the access-list import sent with `postFileWithProgress`, does
not. The root passes the shell what differs:

| Prop | |
|---|---|
| `product` | the word beside the logo and in the tab title ("Admin", "Creators") |
| `groups` | `{ label?, rows: { to, label, icon, count? }[] }[]`, already filtered to what this person may see; no empty group. A group without a `label` has no heading (the creators panel's single group). Only the `activeTo` row is the current page (`aria-current`): the links match exactly, so the router does not also mark a row whose address starts the page's. A `count` above 0 shows as a pill, and as a dot on the icon rail below `lg` |
| `activeTo` | the `to` of the row to light up |
| `header` | `{ title, subtitle? }` for a section route: the shell renders the `PageHeader` with the `PageActions` slot and wraps the screen in its `max-w-5xl` column. Absent on a detail route, which renders its own header and width |
| `email` | the signed-in account, above Sign out |
| `navTop` | rendered between the logo and the nav (the creators panel's creator switcher) |

The tab title is `{title} | Onli {product}`, or `Onli {product}` without a header; after the
first render a change of title moves focus to the page's `h1`. Both Sign out controls call
`signOut`.
