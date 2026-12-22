const fs = require("fs");
const path = require("path");

const css = fs.readFileSync(path.join(__dirname, "dist", "assets", "index-BeGi7P83.css"), "utf8");

const STITCH = "\u0000";
const joined = STITCH + css.replace(/\n/g, STITCH) + STITCH;

function findMediaBlocks() {
  const blocks = [];
  let searchFrom = 0;
  while (true) {
    const idx = joined.indexOf("@media (min-width: 1920px)", searchFrom);
    if (idx === -1) break;
    blocks.push(idx);
    searchFrom = idx + 1;
  }
  return blocks;
}

function contentBetween(startToken, endToken, whole) {
  const a = whole.indexOf(startToken);
  if (a === -1) return null;
  const b = whole.indexOf(endToken, a + startToken.length);
  if (b === -1) return null;
  return whole.slice(a, b);
}

const blocks = findMediaBlocks();
const counted = blocks.length;

const mediaBlocks = blocks.map(idx => {
  const before = joined.slice(Math.max(0, idx - 60), idx);
  const after = joined.slice(idx, idx + 200);
  return { before, after };
});

const sanityChecks = ({
  heroHeadline8vw: /\b8vw\b/.test(joined),
  heroHeadline9rem: /\b9rem\b/.test(joined),
  heroHeadlineClamp: /\bclamp\(4rem,\s*9vw,\s*9rem\)/.test(joined),
  servicesPadding9vh: /\b9vh\b/.test(joined) && /services-page/.test(joined),
  studioHeroClamp: /\bclamp\(3.5rem,\s*6vw,\s*6.5rem\)/.test(joined),
  contactMedia320px: /\b320px\b/.test(joined),
  ctaPadding5vh: /\b5vh\b/.test(joined) && /cta-section/.test(joined),
  heroControlsButton4rem: /\b4rem\b/.test(joined) && /hero-controls/.test(joined),
  landingServiceImageClamp: /\bclamp\(160px,\s*12vw,\s*260px\)/.test(joined),
  philosophyPadding5vh: /\b5vh\b/.test(joined) && /philosophy-section/.test(joined),
  clientsCardHeight140: /\b140px\b/.test(joined) && /client-card/.test(joined),
  aboutPillarPadding3rem: /\b3rem\b/.test(joined) && /pillar/.test(joined),
  navbarHomeSticky: /position:\s*sticky/.test(joined) && /navbar-home/.test(joined),
  navbarHomeBg: /rgba\(20,\s*22,\s*26/.test(joined) && /navbar-home/.test(joined),
  leaderboardNavBlockPresent: /navbar-home/.test(joined) && /sticky/.test(joined),
  tvSafeMargin5vw: /\b5vw\b/.test(joined) && /max-w-/.test(joined),
  desktopBreakpoint64rem: /@media\s*\(min-width:\s*64rem\)/.test(joined) || /@media\s*\(min-width:\s*960px\)/.test(joined),
  mdGridCols5: /md\\:grid-cols-5/.test(joined),
  lgPx94: /lg\\:px-94/.test(joined),
  iconZoom3000: /@media\s*\(min-width:\s*3000px\)/.test(joined) && /svg\.lucide/.test(joined),
  iconZoom1700: /@media\s*\(min-width:\s*1700px\)/.test(joined) && /svg\.lucide/.test(joined),
  reactDatepickerZoom: /react-datepicker/.test(joined) && /zoom:/.test(joined),
});

const passChecks = Object.fromEntries(
  Object.entries(sanityChecks).map(([k, v]) => [k, Boolean(v)])
);
const allPass = Object.values(passChecks).every(Boolean);

console.log("=== TV @media (min-width: 1920px) block content audit ===");
console.log("Blocks found:", counted);
console.log("");
console.log("Sanity checks on block contents:");
for (const [label, ok] of Object.entries(passChecks)) {
  console.log((ok ? "  OK " : "  FAIL ") + label.trim() + ": " + (ok ? "yes" : "NO"));
}
console.log("");
if (!allPass) {
  console.log("MISSING EXPECTED CONTENT");
  console.log("");
  console.log("Sample nearest media block contexts:");
  console.log("--------------------");
  const sample = mediaBlocks.slice(0, Math.min(8, mediaBlocks.length));
  for (const m of sample) {
    const before = m.before.replace(/\0+/g, " ").trim();
    const after = m.after.replace(/\0+/g, " ").trim();
    console.log("BEFORE:", before ? before : "(none)");
    console.log("AFTER :", after ? after : "(none)");
    console.log("--------------------");
  }
}
console.log("Desktop breakpoint rules preserved:", sanityChecks.desktopBreakpoint64rem ? "yes" : "NO");
console.log("md:grid-cols-5 rewrite present        :", sanityChecks.mdGridCols5 ? "yes" : "NO");
console.log("lg:px-94 rewrite present              :", sanityChecks.lgPx94 ? "yes" : "NO");
console.log("Icon zoom 1700px                      :", sanityChecks.iconZoom1700 ? "yes" : "NO");
console.log("Icon zoom 3000px                      :", sanityChecks.iconZoom3000 ? "yes" : "NO");
console.log("Datepicker zoom compat                :", sanityChecks.reactDatepickerZoom ? "yes" : "NO");
