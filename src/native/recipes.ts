import { Platform, type PressableStateCallbackType } from "react-native";

// Class recipes shared by the pressable components. Every class stays whole in the text:
// consumers' Tailwind scans this file as text, so a class assembled from fragments would never
// compile. A recipe may join whole classes or other recipes.
// A hover adds (a wash of the brand, an edge, a lift) and never fades: docs/COMPONENTS.md →
// Hover and press. `hover:` is web only; touch keeps the press states. A hover that moves
// something is `motion-safe:`, so reduced motion keeps only the colours.

/** A control's press feedback: the 97% dip, over `duration-press`, with its colour change. */
export const PRESS = "transition duration-press ease-out active:scale-[0.97]";

/**
 * Room for a finger round a small control. react-native-web drops `hitSlop`, so on the web an
 * invisible `::after` reaches past the control instead; native keeps `hitSlop`. `HIT` takes a 28
 * to 32px control to 44, `HIT_MD` a 36px one, `HIT_ROUND` a 32px icon on every side. Not for a
 * control that clips (`overflow-hidden`).
 */
const web = Platform.OS === "web";
export const HIT = web ? "after:absolute after:inset-x-0 after:-inset-y-2" : "";
export const HIT_MD = web ? "after:absolute after:inset-x-0 after:-inset-y-1" : "";
export const HIT_ROUND = web ? "after:absolute after:-inset-1.5" : "";

/** The blue pill: a deeper blue and a blue shadow under the pointer, deeper still pressed. */
export const BRAND_FILL =
  "bg-brand hover:bg-brand-strong hover:shadow-pill-brand active:bg-brand-deep active:shadow-none";

/** The black pill: lighter with a shadow under the pointer, pure black pressed. */
export const INK_FILL =
  "bg-ink hover:bg-ink-hover hover:shadow-pill-ink active:bg-ink-press active:shadow-none";

/** A transparent control inside a white card: the pale blue wash, one step deeper pressed. */
export const WASH = "hover:bg-surface-hover active:bg-surface-press";

/**
 * The selected or current row, option or orb where it is drawn as a wash: one step deeper than a
 * hover, so where you are never looks like where the pointer is. Its label goes `brand-strong` in
 * Garet 480, its glyph `brand`; it takes no hover of its own.
 */
export const SELECTED = "bg-surface-press";

/** A row inside a white card or a menu: the wash, its focus ring drawn inside the row. */
export const ROW =
  "transition-colors duration-fast hover:bg-surface-hover active:bg-surface-press focus-visible:-outline-offset-2";

/**
 * A quiet round control straight on the paper: a white disc with an edge. It rests on a
 * transparent 1px border so the edge never moves it.
 */
export const PAPER =
  "border border-transparent hover:border-line hover:bg-surface active:border-line-strong active:bg-surface";

/** The ghost pill at rest and its answer to the pointer, apart for a chip that is not pressable. */
export const GHOST_REST = "border-line-strong bg-surface";
export const GHOST_HOVER = "hover:border-ink active:border-ink active:bg-surface-hover";
/** The ghost pill and the idle chip: white on a line that turns ink, the wash pressed. */
export const GHOST = `border ${GHOST_REST} ${GHOST_HOVER}`;

/** A white tile on the paper that is one link: it lifts 1px on a soft shadow. */
export const LIFT =
  "transition duration-fast ease-out motion-safe:hover:-translate-y-px hover:shadow-hover active:translate-y-0 active:scale-[0.995] active:shadow-none";

/**
 * A photo or poster inside its frame (with `group` on its pressable and the frame clipping): the
 * picture grows 3% under the pointer, 1% pressed. Never dimmed.
 */
export const PHOTO_ZOOM =
  "transition-transform duration-base ease-out motion-safe:group-hover:scale-[1.03] group-active:scale-[1.01]";

/**
 * A white card on the paper that holds many targets (a post), or a row on the paper: a 1px
 * edge, ink-muted pressed. Lifting it would fight the hovers inside it.
 */
export const EDGE =
  "transition-shadow duration-fast ease-out hover:ring-1 hover:ring-inset hover:ring-line-hover active:ring-1 active:ring-inset active:ring-ink-muted";

/** The danger pill: white on a red edge, the red wash under the pointer. */
export const DANGER_FILL =
  "border border-danger-edge bg-surface hover:border-danger hover:bg-danger-subtle active:border-danger active:bg-danger-press";

/**
 * A text box's edge, the pill and the rectangle alike (BRANDING.md §16): `line-input`, 3.7:1 on
 * white. `Input` draws it and its `focus:` twin itself; a box whose field sits inside it tracks the
 * focus and wears `FIELD_FOCUSED` instead while the field has it.
 */
export const FIELD = "border border-line-input";

/** A text box holding the caret: the edge turns `focus` with a 1px ring inside it, 2px of blue. */
export const FIELD_FOCUSED = "border border-focus ring-1 ring-inset ring-focus";

/**
 * A text link's label (with `group` on its pressable): brand text and a 1px underline under the
 * pointer. Never a fade.
 */
export const LINK_TEXT =
  "decoration-1 underline-offset-[3px] transition-colors duration-fast group-hover:text-brand-strong group-hover:underline group-active:text-brand-strong";

/**
 * A link whose text its caller styles (a member's name, a post's time): only an underline under
 * the pointer, drawn through the text inside.
 */
export const NAME_LINK = "decoration-1 underline-offset-[3px] hover:underline";

/**
 * Whether the pointer is over a pressable, from its state: react-native-web adds `hovered` (never
 * for touch), native never has it. For a glyph that turns `brand` under the pointer.
 */
export const isHovered = (state: PressableStateCallbackType) =>
  (state as PressableStateCallbackType & { hovered?: boolean }).hovered === true;
