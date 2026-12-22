const fs = require("fs");
const path = require("path");

const raw = fs.readFileSync(path.join(__dirname, "dist", "assets", "index-BeGi7P83.css"), "utf8");
const css = raw.replace(/\r?\n|\r/g, "\n");

const checks = {
  "html.tv base rule           ": /html\.tv\s*\{/.test(css),
  "image filter                ": /html\.tv\s+img[^}]*filter:/.test(css),
  "react-datepicker compat     ": /html\.tv\s*\.react-datepicker/.test(css),
  "hero-headline              ": /html\.tv\s*\.hero-headline/.test(css),
  "services-page               ": /html\.tv\s*\.services-page/.test(css),
  "studio-hero                 ": /html\.tv\s*\.studio-hero/.test(css),
  "contact-hero                ": /html\.tv\s*\.contact-hero/.test(css),
  "cta-section                 ": /html\.tv\s*\.cta-section/.test(css),
  "hero-controls               ": /html\.tv\s*\.hero-controls/.test(css),
  "landing-section             ": /html\.tv\s*\.landing-section/.test(css),
  "philosophy-section          ": /html\.tv\s*\.philosophy-section/.test(css),
  "clients-section             ": /html\.tv\s*\.clients-section/.test(css),
  "projects-section            ": /html\.tv\s*\.projects-section/.test(css),
  "about-section               ": /html\.tv\s*\.about-section/.test(css),
  "navbar-home                 ": /html\.tv\s*\.navbar-home/.test(css),
  "tv-page-title               ": /html\.tv\s*\.tv-page-title/.test(css),
  "tv-lead                     ": /html\.tv\s*\.tv-lead/.test(css),
  "hero-slider 8vw            ": /\b8vw\b/.test(css),
  "hero headline 9rem         ": /\b9rem\b/.test(css),
  "services 9vh                ": /\b9vh\b/.test(css) && /services-page/.test(css),
  "studio hero clamp 6.5rem   ": /\bclamp\(3\.5rem,\s*6vw,\s*6\.5rem\)/.test(css),
  "contact media 320px        ": /\b320px\b/.test(css),
  "cta padding 5vh            ": /\b5vh\b/.test(css) && /cta-section/.test(css),
  "hero-controls button 4rem  ": /\b4rem\b/.test(css) && /hero-controls/.test(css),
  "landing image clamp        ": /\bclamp\(160px,\s*12vw,\s*260px\)/.test(css),
  "philosophy 5vh             ": /\b5vh\b/.test(css) && /philosophy-section/.test(css),
  "client card height 140px    ": /\b140px\b/.test(css) && /client-card/.test(css),
  "about pillar padding 3rem  ": /\b3rem\b/.test(css) && /pillar/.test(css),
  "navbar-home sticky          ": /position:\s*sticky/.test(css) && /navbar-home/.test(css),
  "navbar bg tint 20,22,26     ": /rgba\(20,\s*22,\s*26/.test(css) && /navbar-home/.test(css),
  "tv-safe margin 5vw          ": /\b5vw\b/.test(css) && /max-w-/.test(css),
  "md:grid-cols-5              ": /md\\:grid-cols-5/.test(css),
  "lg:px-94                    ": /lg\\:px-94/.test(css),
  "@media 1700px icon zoom     ": /@media\s*\(min-width:\s*1700px\)/.test(css),
  "@media 3000px icon zoom     ": /@media\s*\(min-width:\s*3000px\)/.test(css),
  "svg.lucide present          ": /svg\.lucide/.test(css),
  "desktop 64rem/960px block   ": /@media\s*\(min-width:\s*64rem[\n,]|min-width:\s*960px[\n,]/.test(css),
  "react-datepicker zoom       ": /react-datepicker/.test(css) && /zoom:/.test(css),
};

const labels = Object.keys(checks);
const present = Object.fromEntries(
  labels.map(l => [l, Boolean(checks[l])])
);

const allGood = labels.every(l => present[l]);

console.log("=== TV-only CSS presence audit (production build) ===");
for (const l of labels) {
  console.log((present[l] ? "  OK " : "  FAIL ") + l + ": " + (present[l] ? "yes" : "NO"));
}
console.log("");
console.log("All required TV + companion rules present?:", allGood ? "YES" : "MISSING SOMETHING");
