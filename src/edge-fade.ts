/**
 * The fades where content scrolls out of sight, framework-free (`@onli/ui/edge-fade`): how one
 * comes in and how it is painted, for the member app's `EdgeFade` and the admin's `FadeScroll`.
 * Covered by `bun run test`.
 */

/**
 * The px of content going behind an edge over which its fade comes in, and over which it goes as
 * the end arrives, so nothing at rest is ever washed.
 */
export const FADE_RAMP = 24;

/** A fade's opacity with `behind` px of content past its edge; a part of a pixel is none. */
export const fadeOpacity = (behind: number) =>
  Math.min(1, Math.max(0, Math.floor(behind)) / FADE_RAMP);

const FADE_JOINTS = 8;

/**
 * A fade's paint from its edge to its foot, as gradient stops of [strength 0 to 1, % of the way]:
 * full at the edge, easing out to nothing. A straight ramp ends in a corner the eye finds as a
 * line, and over anything dark (a video, a photo) it lies as a band of fog; eased, most of its
 * depth is nearly clear.
 */
export const FADE_STOPS = Array.from({ length: FADE_JOINTS + 1 }, (_, joint) => {
  const along = joint / FADE_JOINTS;
  return [Math.round((1 - along) ** 2 * 1000) / 1000, along * 100] as const;
});
