import { iconSizes, radii, spaces } from "./tokens/shape";

/**
 * What a source file's class names can say of the design rules (docs/RULES.md), for a test in each
 * app to run over its own files. What only a drawn page shows, `scripts/audit-page.js` looks for.
 */
export interface Breach {
  line: number;
  /** The class, or the icon's size, as written. */
  found: string;
  rule: string;
}

const RULES = {
  space: `spacing is one of ${spaces.filter((n) => n > 1).join(", ")}, or whole 8s above that`,
  corner: `corners are rounded-${Object.keys(radii).join(", -")} and nothing else exists`,
  colour: "a colour is a token, never a value",
  shadow: "a shadow is a token, never a value",
  gradient: "no gradients: the spectrum is earned, and drawn by the kit",
  caps: "sentence case, never all capitals",
  weight: "a weight is a family: font-body, font-body-md, font-body-bold, font-display-bold",
  icon: `an icon is ${iconSizes.join(", ")}`,
};

const SPACE = /^-?(?:[pm][xytrbl]?|gap(?:-[xy])?|space-[xy])-(?:(px)|(\d+(?:\.\d+)?)|\[(\d+)px\])$/;
const CORNER = /^rounded(?:-(?:[trblse]|[tb][lr]|[se][se]))?(?:-(.+))?$/;
const COLOUR = /^(?:bg|text|border|ring|outline|fill|stroke|from|via|to)-\[(?:#|rgb|hsl)/;
const WEIGHT = /^font-(?:thin|light|normal|medium|semibold|bold|extrabold|black)$/;
const ICON = /<(?:Ico|Icon)\b[^>]*?\bsize=\{(\d+)\}/g;

const fits = (px: number) =>
  (spaces as readonly number[]).includes(px) || (px > 48 && px % 8 === 0);

function ruleOf(utility: string): keyof typeof RULES | undefined {
  const space = SPACE.exec(utility);
  if (space) {
    const [, line, step, px] = space;
    return fits(line ? 1 : step ? Number(step) * 4 : Number(px)) ? undefined : "space";
  }
  const corner = CORNER.exec(utility);
  if (corner) return corner[1] !== undefined && corner[1] in radii ? undefined : "corner";
  if (COLOUR.test(utility)) return "colour";
  if (utility.startsWith("shadow-[")) return "shadow";
  if (utility.startsWith("bg-gradient-")) return "gradient";
  if (utility === "uppercase") return "caps";
  return WEIGHT.test(utility) ? "weight" : undefined;
}

/** Every class and icon size in `source` that breaks a rule, but for those in `except`. */
export function breaches(source: string, except: Iterable<string> = []): Breach[] {
  const fine = new Set(except);
  const found: Breach[] = [];
  const say = (line: number, what: string, rule: keyof typeof RULES) => {
    if (!fine.has(what)) found.push({ line, found: what, rule: RULES[rule] });
  };
  source.split("\n").forEach((text, i) => {
    if (/^\s*(?:\/\/|\/?\*)/.test(text)) return;
    for (const word of text.split(/[\s"'`{}()]+/)) {
      const rule = ruleOf(word.slice(word.lastIndexOf(":") + 1));
      if (rule) say(i + 1, word, rule);
    }
  });
  for (const icon of source.matchAll(ICON))
    if (!(iconSizes as readonly number[]).includes(Number(icon[1])))
      say(source.slice(0, icon.index).split("\n").length, `size={${icon[1]}}`, "icon");
  return found.sort((a, b) => a.line - b.line);
}
