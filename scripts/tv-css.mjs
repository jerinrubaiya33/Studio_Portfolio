// Runs after `vite build`. A TV browser often reports a screen only 960px wide even though
// the picture is 44 inches across. Tailwind would then pick the tablet layout (its laptop
// layout starts at 1024px). On a TV the base text size grows with the screen (src/tv.css),
// so every TV, whatever width it reports, has the same space in rem: about 80rem, like a
// laptop. This writes dist/assets/tv-*.css: a copy of the lg, xl and 2xl rules, limited to
// html.tv and to TV widths below each breakpoint, so a 960px TV gets the laptop layout.
// public/tv-init.js loads the file on TVs only. Nothing here reaches other devices.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

export const TV_MIN = 800; // narrowest TV width treated as a laptop-sized screen
const BREAKPOINTS = [
  ["64rem", 1023], // lg
  ["80rem", 1279], // xl
  ["96rem", 1535], // 2xl
];

/** CSS text for the TV copies, built from the compiled main stylesheet */
export function tvBreakpointCss(mainCss) {
  const root = postcss.parse(mainCss);
  const out = [];
  for (const [rem, max] of BREAKPOINTS) {
    root.walkAtRules("media", (at) => {
      if (at.parent.type !== "root" && at.parent.type !== "atrule") return;
      // only the plain min-width rule of this breakpoint, e.g. "(width>=64rem)"
      if (at.params.replace(/\s/g, "") !== `(width>=${rem})`) return;
      const copy = at.clone({ params: `(min-width:${TV_MIN}px) and (max-width:${max}px)` });
      copy.walkRules((rule) => {
        if (rule.parent.type === "atrule" && rule.parent.name === "keyframes") return;
        rule.selectors = rule.selectors.map((s) => `html.tv ${s}`);
      });
      out.push(copy.toString());
    });
  }
  return out.join("\n");
}

// when run directly (not imported by legacy-css.mjs)
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const dist = path.join(root, "dist");
  const indexFile = path.join(dist, "index.html");
  const html = fs.readFileSync(indexFile, "utf8");
  const cssHref = (html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"/) || [])[1];
  if (!cssHref) throw new Error("No stylesheet found in dist/index.html");
  const css = tvBreakpointCss(fs.readFileSync(path.join(dist, cssHref), "utf8"));
  if (!css.includes("html.tv")) throw new Error("No breakpoint rules found to copy for TVs");
  const name = `tv-${createHash("sha256").update(css).digest("hex").slice(0, 8)}.css`;
  fs.writeFileSync(path.join(dist, "assets", name), css);
  const tag = html.match(/<script src="\/tv-init\.js"[^>]*>/);
  if (!tag) throw new Error("tv-init.js tag missing from dist/index.html");
  fs.writeFileSync(indexFile, html.replace(tag[0], tag[0].replace(">", ` data-tv-css="/assets/${name}">`)));
  console.log(`tv-css: ${name} (${Math.round(css.length / 1024)} KB, TVs only)`);
}
