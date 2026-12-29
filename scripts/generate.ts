import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { primitives, semantic } from "../src/tokens/colors";
import { cssEasing, motion } from "../src/tokens/motion";
import { iconSizes, layout, radii, shadows, spaces } from "../src/tokens/shape";
import { fontFamilies, fontSizes, fontWeights, webFontFamilies } from "../src/tokens/typography";

const root = join(import.meta.dir, "..");
const banner = "GENERATED from src/tokens — edit tokens, then `bun run generate`.";

const { sidebar, rail, ...columns } = layout;

type FontToken = keyof typeof fontFamilies;
type WebFamily = (typeof webFontFamilies)[FontToken];

const fallbacks: Record<WebFamily, string> = {
  "Nib Pro": "Georgia, serif",
  Garet: "ui-sans-serif, system-ui, sans-serif",
  "Bleur Neue": '"Garet", sans-serif',
};
const fontStack = (token: FontToken, family: string) =>
  `"${family}", ${fallbacks[webFontFamilies[token]]}`;
const fontTokens = Object.keys(fontFamilies) as FontToken[];

const preset = {
  theme: {
    // Replace Tailwind's scales instead of extending them: only the kit's radii and shadows exist.
    borderRadius: Object.fromEntries(Object.entries(radii).map(([k, v]) => [k, `${v}px`])),
    boxShadow: shadows,
    extend: {
      colors: { ...semantic, ...primitives },
      fontFamily: Object.fromEntries(Object.entries(fontFamilies).map(([k, v]) => [k, [v]])),
      fontSize: Object.fromEntries(
        Object.entries(fontSizes).map(([k, [size, line]]) => [k, [`${size}px`, `${line}px`]]),
      ),
      // content columns are max-widths; the fixed shell columns are widths (w-sidebar / w-rail)
      maxWidth: Object.fromEntries(Object.entries(columns).map(([k, v]) => [k, `${v}px`])),
      width: { sidebar: `${sidebar}px`, rail: `${rail}px` },
      transitionDuration: Object.fromEntries(
        Object.entries(motion.duration).map(([k, v]) => [k, `${v}ms`]),
      ),
      // DEFAULT is what the bare `transition` utility uses
      transitionTimingFunction: {
        DEFAULT: cssEasing(motion.curve.out),
        out: cssEasing(motion.curve.out),
        "in-out": cssEasing(motion.curve.inOut),
        drawer: cssEasing(motion.curve.drawer),
      },
    },
  },
};

writeFileSync(
  join(root, "src/tailwind/preset.js"),
  `// ${banner}\nmodule.exports = ${JSON.stringify(preset, null, 2)};\n`,
);

const cssVars: string[] = [];
for (const [name, value] of Object.entries(semantic)) cssVars.push(`  --color-${name}: ${value};`);
for (const [name, scale] of Object.entries(primitives))
  for (const [step, value] of Object.entries(scale))
    cssVars.push(`  --color-${name}-${step}: ${value};`);
for (const name of fontTokens)
  cssVars.push(`  --font-${name}: ${fontStack(name, fontFamilies[name])};`);
for (const [name, [size, line]] of Object.entries(fontSizes)) {
  cssVars.push(`  --text-${name}: ${size}px;`);
  cssVars.push(`  --text-${name}--line-height: ${line}px;`);
}
// Replaces Tailwind's radius and shadow scales with the kit's. `rounded-none` and `rounded-full`
// are static utilities in v4, so only the steps between them become variables.
cssVars.push("  --radius-*: initial;");
for (const [name, value] of Object.entries(radii))
  if (name !== "none" && name !== "full") cssVars.push(`  --radius-${name}: ${value}px;`);
cssVars.push("  --shadow-*: initial;");
for (const [name, value] of Object.entries(shadows)) cssVars.push(`  --shadow-${name}: ${value};`);
for (const [name, value] of Object.entries(layout))
  cssVars.push(`  --container-${name}: ${value}px;`);

writeFileSync(
  join(root, "src/css/theme.css"),
  `/* ${banner} Tailwind v4 consumers: @import this after tailwindcss. */\n@theme {\n${cssVars.join("\n")}\n}\n`,
);

// biome formats css hex lowercase
const thumb = semantic["line-strong"].toLowerCase();
const thumbHover = semantic["ink-faint"].toLowerCase();
const focusRing = semantic.focus.toLowerCase();
const baseCss = `/* ${banner} Shared web base styles; import after the Tailwind entry. */

/* All scrollbars: thumb only, no track. */
* {
  scrollbar-width: thin;
  scrollbar-color: ${thumb} transparent;
}
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: ${thumb};
}
::-webkit-scrollbar-thumb:hover {
  background: ${thumbHover};
}
::-webkit-scrollbar-corner {
  background: transparent;
}

/* One brand ring for every keyboard-focused control. Layered, so a consumer's own rule (a
   field that keeps its border signal instead) wins over it. */
@layer base {
  :focus-visible {
    outline: 2px solid ${focusRing};
    outline-offset: 2px;
  }
}
`;
writeFileSync(join(root, "src/css/base.css"), baseCss);

// Native registers one family per token, so `font-body-bold` names a family. The web loads
// the three real families, so the family tokens are re-pointed at them and each token's
// weight is applied separately — Tailwind v4 has no `--font-*--font-weight` modifier, hence
// the base rules.
const webFamilyList = [...new Set(Object.values(webFontFamilies))]
  .map((family) => `"${family}"`)
  .join(", ");
const webFamilyVars = fontTokens
  .map((name) => `  --font-${name}: ${fontStack(name, webFontFamilies[name])};`)
  .join("\n");
const webWeightRules = fontTokens
  .map((name) => `  .font-${name} {\n    font-weight: ${fontWeights[name]};\n  }`)
  .join("\n");
const fontsWebCss = `/* ${banner} Web consumers only; @import after theme.css.
   This package ships no font files: the consumer declares the families itself with
   @font-face, under exactly these names: ${webFamilyList}. */
@theme {
${webFamilyVars}
}

@layer base {
${webWeightRules}
}
`;
writeFileSync(join(root, "src/css/fonts-web.css"), fontsWebCss);

// Plain-JS tokens for consumers with no TypeScript loader in front of node_modules
// (onli-server runs `node dist/index.js`). `./tokens` in package.json points here; the
// `.d.ts` carries the same literal types `as const` gives the source.
const literal = (v: unknown): string => {
  if (Array.isArray(v)) return `readonly [${v.map(literal).join(", ")}]`;
  if (v && typeof v === "object")
    return `{ ${Object.entries(v)
      .map(([k, x]) => `readonly ${JSON.stringify(k)}: ${literal(x)}`)
      .join("; ")} }`;
  return JSON.stringify(v);
};
const tokenExports = {
  primitives,
  semantic,
  layout,
  radii,
  shadows,
  motion,
  fontFamilies,
  fontWeights,
  webFontFamilies,
  fontSizes,
  spaces,
  iconSizes,
};
const tokensDir = join(root, "src/tokens/dist");
mkdirSync(tokensDir, { recursive: true });
writeFileSync(
  join(tokensDir, "index.mjs"),
  `// ${banner}\n${Object.entries(tokenExports)
    .map(([name, value]) => `export const ${name} = ${JSON.stringify(value, null, 2)};`)
    .join("\n")}\n`,
);
writeFileSync(
  join(tokensDir, "index.d.mts"),
  `// ${banner}\n${Object.entries(tokenExports)
    .map(([name, value]) => `export declare const ${name}: ${literal(value)};`)
    .join(
      "\n",
    )}\nexport type SemanticColor = keyof typeof semantic;\nexport type IconSize = (typeof iconSizes)[number];\n`,
);

console.log(
  "wrote src/tailwind/preset.js, src/css/theme.css, src/css/base.css, src/css/fonts-web.css, and src/tokens/dist/",
);
