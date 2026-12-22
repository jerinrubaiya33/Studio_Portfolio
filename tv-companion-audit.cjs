const fs = require("fs");
const s = fs.readFileSync("src/tv.css", "utf8");
const t = fs.readFileSync("dist/assets/index-mN4e5gQy.css", "utf8");

function count(regex, text) {
  let m, n = 0;
  while ((m = regex.exec(text)) !== null) n++;
  return n;
}

const src1700 = /@media\s*\(min-width:\s*1700px\)/;
const src3000 = /@media\s*\(min-width:\s*3000px\)/;
const src64rem = /@media\s*\(min-width:\s*64rem\)/;
const src960 = /@media\s*\(min-width:\s*960px\)/;
const src1920 = /@media\s*\(min-width:\s*1920px\)/;

const dist1700 = count(src1700, t);
const dist3000 = count(src3000, t);
const dist64rem = count(src64rem, t);
const dist960 = count(src960, t);
const dist1920 = count(src1920, t);

const checks = {
  "src: html.tv base               ": /html\.tv\s*\{/.test(s),
  "dist: html.tv base              ": /html\.tv\s*\{/.test(t),

  "src: image filter                 ": /html\.tv\s+img[^}]*filter:/.test(s),
  "dist: image filter               ": /html\.tv\s+img[^}]*filter:/.test(t),

  "src: react-datepicker compat        ": /html\.tv\s*\.react-datepicker/.test(s),
  "dist: react-datepicker compat       ": /html\.tv\s*\.react-datepicker/.test(t),

  "src: hero-headline                  ": /html\.tv\s*\.hero-headline/.test(s),
  "dist: hero-headline                ": /html\.tv\s*\.hero-headline/.test(t),

  "src: services-page                  ": /html\.tv\s*\.services-page/.test(s),
  "dist: services-page                ": /html\.tv\s*\.services-page/.test(t),

  "src: studio-hero                    ": /html\.tv\s*\.studio-hero/.test(s),
  "dist: studio-hero                  ": /html\.tv\s*\.studio-hero/.test(t),

  "src: contact-hero                   ": /html\.tv\s*\.contact-hero/.test(s),
  "dist: contact-hero                 ": /html\.tv\s*\.contact-hero/.test(t),

  "src: cta-section                    ": /html\.tv\s*\.cta-section/.test(s),
  "dist: cta-section                  ": /html\.tv\s*\.cta-section/.test(t),

  "src: hero-controls                  ": /html\.tv\s*\.hero-controls/.test(s),
  "dist: hero-controls                ": /html\.tv\s*\.hero-controls/.test(t),

  "src: landing-section                ": /html\.tv\s*\.landing-section/.test(s),
  "dist: landing-section              ": /html\.tv\s*\.landing-section/.test(t),

  "src: philosophy-section             ": /html\.tv\s*\.philosophy-section/.test(s),
  "dist: philosophy-section           ": /html\.tv\s*\.philosophy-section/.test(t),

  "src: clients-section                ": /html\.tv\s*\.clients-section/.test(s),
  "dist: clients-section              ": /html\.tv\s*\.clients-section/.test(t),

  "src: projects-section               ": /html\.tv\s*\.projects-section/.test(s),
  "dist: projects-section             ": /html\.tv\s*\.projects-section/.test(t),

  "src: about-section                  ": /html\.tv\s*\.about-section/.test(s),
  "dist: about-section                ": /html\.tv\s*\.about-section/.test(t),

  "src: navbar-home                    ": /html\.tv\s*\.navbar-home/.test(s),
  "dist: navbar-home                  ": /html\.tv\s*\.navbar-home/.test(t),

  "src: tv-page-title                  ": /html\.tv\s*\.tv-page-title/.test(s),
  "dist: tv-page-title                ": /html\.tv\s*\.tv-page-title/.test(t),

  "src: tv-lead                        ": /html\.tv\s*\.tv-lead/.test(s),
  "dist: tv-lead                      ": /html\.tv\s*\.tv-lead/.test(t),

  "src: navbar-home sticky              ": /position:\s*sticky/.test(s) && /navbar-home/.test(s),
  "dist: navbar-home sticky           ": /position:\s*sticky/.test(t) && /navbar-home/.test(t),

  "src: navbar bg tint rgba(20, 22, 26   ": /rgba\(20,\s*22,\s*26/.test(s) && /navbar-home/.test(s),
  "dist: navbar bg tint rgba(20, 22, 26   ": /rgba\(20,\s*22,\s*26/.test(t) && /navbar-home/.test(t),

  "src: @media 1920px sections         ": src1920.test(s),
  "dist: @media 1920px count           ": dist1920 >= 11,

  "src: @media (min-width: 1700px)  ": src1700.test(s),
  "src: @media (min-width: 3000px)  ": src3000.test(s),
  "src: @media (min-width: 64rem)   ": src64rem.test(s),
  "src: @media (min-width: 960px)   ": src960.test(s) || /960px/.test(s),
  "src: @media (min-width: 960px) arm  ": /960px/.test(s),

  "dist: @media (min-width: 1700px) count  ": dist1700 === 1,
  "dist: @media (min-width: 3000px) count  ": dist3000 === 1,
  "dist: @media (min-width: 64rem) count   ": dist64rem === 1,
  "dist: @media (min-width: 960px) count   ": dist960 === 1,

  "dist: @media (min-width: 1920px) count  ": dist1920 === 0,
  "dist: @media (min-width: 1920px) really missing?": dist1920 === 0 && src1920.test(s),
};

const labels = Object.keys(checks);
const present = Object.fromEntries(labels.map(l => [l, Boolean(checks[l])]));
const allGood = labels.every(l => present[l]);
const fails = labels.filter(l => !present[l]);

const out = [];
out.push("=== TV-only CSS presence audit (src vs dist, exact counts) ===");
for (const l of labels) {
  out.push((present[l] ? "  OK " : "  FAIL ") + l + ": " + (present[l] ? "yes" : "NO"));
}
out.push("");
out.push("All required TV + companion rules present?:", allGood ? "YES" : "MISSING SOMETHING");
out.push("Fails:", fails.join(", ") || "none");
out.push("");
out.push("Count details:");
out.push("  src @media (min-width: 1920px) rows :", count(src1920, s), "(target: any >= 1)");
out.push("  dist @media (min-width: 1920px) rows:", dist1920, "(expected if src bundled into dist: " + count(src1920, s) + ")");
out.push("  dist @media (min-width: 1700px) rows:", dist1700, "(expected 1)");
out.push("  dist @media (min-width: 3000px) rows:", dist3000, "(expected 1)");
out.push("  dist @media (min-width: 64rem) rows:", dist64rem, "(expected 1)");
out.push("  dist @media (min-width: 960px) rows:", dist960, "(expected 1; note src uses it as a second arm at line 77)");
out.push("");
out.push("Lengths:");
out.push("  src/tv.css bytes:", s.length);
out.push("  dist/assets/index-mN4e5gQy.css bytes:", t.length);
out.push("");
out.push("Interpretation:");
out.push("  - If dist1920 is 0 while src1920 > 0, tv.css is probably NOT bundled into the main CSS.");
out.push("  - That would mean tv rules only apply when tv-init.js injects the legacy CSS at runtime.");
out.push("  - If that is true, the next step is to import tv.css from the Vite entry (src/main.jsx) and rebuild.");
console.log(out.join("\n"));
