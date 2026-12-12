/** Badges and rank emblems are drawn in one 48-unit box, so the two systems share a scale. */
export const BOX = 48;

/** A path coordinate: at most two decimals, no trailing zeros. */
export const n = (v: number) => Number(v.toFixed(2)).toString();

/**
 * One drawing's body, painted flat in the colour it is given. Whatever sits behind it shows
 * through a drawing's cut-outs, which are real holes (`compound`), never shapes painted in the
 * background's colour, so one drawing works on a paper, blue, black or striped disc alike.
 */
export type Art = (ink: string) => string;

export const WHITE = "#FFFFFF";

/** Flat shapes a drawing is built from, each painted in one fill. */
export const rect = (x: number, y: number, w: number, h: number, r: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
export const dot = (cx: number, cy: number, r: number, fill: string) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
export const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`;
export const line = (d: string, stroke: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** One path made of several outlines; the inner ones are holes. */
export const compound = (fill: string, ...outlines: string[]) =>
  `<path d="${outlines.join("")}" fill="${fill}" fill-rule="evenodd"/>`;

/** A rounded rectangle as an outline, for a hole or part of a `compound`. */
export const rounded = (x: number, y: number, w: number, h: number, r: number) =>
  `M${n(x + r)} ${n(y)}H${n(x + w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w)} ${n(y + r)}V${n(y + h - r)}` +
  `A${n(r)} ${n(r)} 0 0 1 ${n(x + w - r)} ${n(y + h)}H${n(x + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y + h - r)}` +
  `V${n(y + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}Z`;

/** A circle as an outline, as two half arcs (one near-complete arc is ill-conditioned). */
export const circle = (cx: number, cy: number, r: number) =>
  `M${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 0 ${n(cx + r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 0 ${n(cx - r)} ${n(cy)}Z`;

/** How a drawing sits in its frame: a scale about the centre of the 48-unit box, then a shift. */
export type Fit = readonly [scale: number, dx: number, dy: number];

/** `body` scaled by `scale` about the box's centre and shifted by (`dx`, `dy`). */
export const fitted = (body: string, [scale, dx, dy]: Fit) =>
  `<g transform="translate(${n(24 + dx)} ${n(24 + dy)}) scale(${n(scale)}) translate(-24 -24)">${body}</g>`;
