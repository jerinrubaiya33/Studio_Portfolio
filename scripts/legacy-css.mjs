// Runs after `vite build`. Smart TVs often run browsers several years old, which cannot
// read the stylesheet Tailwind produces (cascade layers, oklch colours, nesting) and so
// show the site unstyled. This writes a second copy they can read, dist/assets/legacy-*.css.
// public/tv-init.js loads it only in browsers that need it; everyone else never sees it.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import cascadeLayers from "@csstools/postcss-cascade-layers";
import { transform } from "lightningcss";
import { tvBreakpointCss } from "./tv-css.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const indexFile = path.join(dist, "index.html");
const html = fs.readFileSync(indexFile, "utf8");
const cssHref = (html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"/) || [])[1];
if (!cssHref) throw new Error("No stylesheet found in dist/index.html");

// 1. lower nesting, new colour formats, media query ranges, inset ...
const targets = { chrome: 79 << 16 };
const mainCss = fs.readFileSync(path.join(dist, cssHref), "utf8");
const lowered = transform({
  filename: "app.css",
  // the TV breakpoint copies (see tv-css.mjs) travel inside the old-browser file too
  code: Buffer.from(mainCss + "\n" + tvBreakpointCss(mainCss)),
  targets,
  minify: false,
}).code.toString();

// 2. fill the gaps lightningcss leaves
const oldBrowserGaps = {
  postcssPlugin: "old-tv-gaps",
  Once(css) {
    // Tailwind only sets its --tw-* defaults here for old Safari/Firefox; old Chrome needs them too
    css.walkAtRules("supports", (rule) => {
      if (rule.params.includes("-webkit-hyphens")) rule.replaceWith(rule.nodes);
    });
    css.walkDecls((decl) => {
      if (/\d[dsl]v[hw]\b/.test(decl.value)) decl.value = decl.value.replace(/(\d)[dsl](v[hw])\b/g, "$1$2");
    });
    // padding-inline, margin-block, inset-inline ... arrived in Chrome 87. The site reads
    // left to right, so they become the ordinary left/right/top/bottom properties.
    css.walkDecls(/^(padding|margin|inset)-(inline|block)(-start|-end)?$/, (decl) => {
      const [, kind, axis, edge] = decl.prop.match(/^(padding|margin|inset)-(inline|block)(-start|-end)?$/);
      const sides = axis === "inline" ? ["left", "right"] : ["top", "bottom"];
      const name = (side) => (kind === "inset" ? side : `${kind}-${side}`);
      const parts = postcss.list.space(decl.value);
      const targetsList = edge
        ? [[name(sides[edge === "-start" ? 0 : 1]), decl.value]]
        : [[name(sides[0]), parts[0]], [name(sides[1]), parts[1] ?? parts[0]]];
      for (const [prop, value] of targetsList) decl.cloneBefore({ prop, value });
      decl.remove();
    });
    // transform: scale() in old browsers takes numbers only, not percentages
    css.walkDecls(/^--tw-scale-[xy]$/, (decl) => {
      const percent = decl.value.trim().match(/^([\d.]+)%$/);
      if (percent) decl.value = String(percent[1] / 100);
    });
    // `translate:` and `scale:` arrived in Chrome 104
    const extra = [];
    css.walkDecls(/^(translate|scale)$/, (decl) => {
      const rule = decl.parent;
      if (rule.type !== "rule" || decl.value === "none") return;
      const parts = postcss.list.space(decl.value);
      extra.push({ rule, prop: decl.prop, value: `${decl.prop}(${parts.slice(0, 2).join(", ")})` });
    });
    for (const { rule, prop, value } of extra) {
      const fallback = postcss.atRule({ name: "supports", params: `not (${prop}: 0px)` });
      if (prop === "scale") fallback.params = "not (translate: 0px)";
      fallback.append(postcss.rule({ selector: rule.selector, nodes: [postcss.decl({ prop: "transform", value })] }));
      rule.after(fallback);
    }
  },
};
const result = await postcss([cascadeLayers(), oldBrowserGaps]).process(lowered, { from: undefined });
// targets again: without them the minifier writes the new range syntax back into @media
const out = transform({ filename: "legacy.css", code: Buffer.from(result.css), targets, minify: true }).code;
if (/@media[^{]*[<>]=?/.test(out.toString())) throw new Error("legacy CSS still has range media queries, which old TVs ignore");

const name = `legacy-${createHash("sha256").update(out).digest("hex").slice(0, 8)}.css`;
fs.writeFileSync(path.join(dist, "assets", name), out);
const tag = html.match(/<script src="\/tv-init\.js"[^>]*>/);
if (!tag) throw new Error("tv-init.js tag missing from dist/index.html");
fs.writeFileSync(indexFile, html.replace(tag[0], tag[0].replace(">", ` data-legacy-css="/assets/${name}">`)));
console.log(`legacy-css: ${name} (${Math.round(out.length / 1024)} KB, old browsers only)`);
