const fs = require("fs");
const path = require("path");

const css = fs.readFileSync(path.join(__dirname, "dist", "assets", "index-BeGi7P83.css"), "utf8");

const sectionRegex = /@media\s+\(min-width:\s*1920px\)/g;
const count = (css.match(sectionRegex) || []).length;

const checks = {
  "base rules html.tv               ": /html\.tv\s*\{/.test(css),
  "image filter present             ": /html\.tv\s+img[^}]*filter:/.test(css),
  "react-datepicker compat         ": /html\.tv\s*\.react-datepicker/.test(css),
  "hero-headline                   ": /html\.tv\s*\.hero-headline/.test(css),
  "services-page                   ": /html\.tv\s*\.services-page/.test(css),
  "studio-hero                     ": /html\.tv\s*\.studio-hero/.test(css),
  "contact-hero                    ": /html\.tv\s*\.contact-hero/.test(css),
  "cta-section                     ": /html\.tv\s*\.cta-section/.test(css),
  "hero-controls                   ": /html\.tv\s*\.hero-controls/.test(css),
  "landing-section                 ": /html\.tv\s*\.landing-section/.test(css),
  "philosophy-section              ": /html\.tv\s*\.philosophy-section/.test(css),
  "clients-section                 ": /html\.tv\s*\.clients-section/.test(css),
  "projects-section                ": /html\.tv\s*\.projects-section/.test(css),
  "about-section                   ": /html\.tv\s*\.about-section/.test(css),
  "navbar-home (leaderboard nav)   ": /html\.tv\s*\.navbar-home/.test(css),
  "tv-page-title                   ": /html\.tv\s*\.tv-page-title/.test(css),
  "tv-lead                         ": /html\.tv\s*\.tv-lead/.test(css),
};

const allPass = Object.values(checks).every(Boolean);

console.log("=== TV-only CSS presence audit (production build) ===");
console.log("Total @media (min-width: 1920px) blocks:", count);
console.log("");
for (const [label, ok] of Object.entries(checks)) {
  console.log((ok ? "  OK " : "  MISSING ") + label.trim() + ": " + (ok ? "yes" : "NO"));
}
console.log("");
console.log("All required TV blocks present:", allPass ? "YES" : "MISSING SOMETHING");
