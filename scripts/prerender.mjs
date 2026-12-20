// Runs after `vite build` (see "build" in package.json). It gives search engines (and
// visitors without JavaScript) what a plain single-page app cannot:
//
//   dist/index.html                  the home page with its own title, description,
//                                    canonical, Open Graph tags and structured data
//   dist/_seo/<page>.html            the same for /services /projects /studio /contact /news
//   dist/_seo/services/<slug>.html   one file per service page
//   dist/_seo/projects/<id>.html     one file per project page
//   dist/og/*.jpg                    1200x630 share images (one per project + the brand)
//   dist/sitemap.xml                 every page, with image entries for projects
//
// The server hands these files to visitors of the matching address (see public/.htaccess);
// React then takes over. The tags come from the same functions the live pages use
// (src/seo/*), so the HTML a crawler sees and the page a visitor sees cannot disagree.
//
// Tags written here carry `data-prerender`; src/main.jsx removes them before React starts
// and <SeoHead> writes identical ones. Tags without that attribute stay for good.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { SITE, BRAND, BUSINESS, SHARE_IMAGE, orgFull } from "../src/seo/site.js";
import { projectSeo } from "../src/seo/projectSeo.js";
import { serviceSeo, servicePath } from "../src/seo/serviceSeo.js";
import { pageSeo, PAGE_PATHS } from "../src/seo/pages.js";
import { headTags, jsonLdString } from "../src/seo/headTags.js";
import { services, serviceCatalog, serviceBySlug } from "../src/data/servicesData.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const today = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

if (!fs.existsSync(path.join(dist, "index.html"))) throw new Error("dist/index.html not found: run `vite build` first");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (template.includes("data-prerender")) throw new Error("dist/index.html is already prerendered: run `vite build` first");
if (!template.includes('<div id="root"></div>')) throw new Error('Expected an empty <div id="root"></div> in dist/index.html');

// --- 1. Read the project list. The data file imports images, which plain Node cannot
//        load, so each image import is swapped for its file name before evaluating.
const dataSrc = fs.readFileSync(path.join(root, "src/data/ProjectsData.js"), "utf8");
const dataJs = dataSrc.replace(
  /^import\s+(\w+)\s+from\s+["']\.\.\/assets\/([^"']+)["'];?/gm,
  (_, v, file) => `const ${v} = ${JSON.stringify(file)};`
);
if (/^\s*import\s/m.test(dataJs)) throw new Error("ProjectsData.js has an import this script does not understand");
const { projects } = await import("data:text/javascript;base64," + Buffer.from(dataJs).toString("base64"));
const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));

// --- 2. Match each source image to the fingerprinted copy Vite wrote to dist/assets.
const built = fs.readdirSync(path.join(dist, "assets"));
function builtPath(file) {
  const ext = path.extname(file);
  const re = new RegExp(`^${escRe(path.basename(file, ext))}-[\\w-]{8}${escRe(ext)}$`);
  const hit = built.find((f) => re.test(f));
  if (!hit) throw new Error(`No built copy of src/assets/${file} in dist/assets`);
  return `/assets/${encodeURI(hit)}`;
}
const builtUrl = (file) => `${SITE}${builtPath(file)}`;

// --- 3. Last-modified dates from git (today if the file has uncommitted changes).
function lastmod(files) {
  let best = "";
  for (const f of files) {
    let d = "";
    try {
      const dirty = execFileSync("git", ["status", "--porcelain", "--", f], { cwd: root }).toString().trim();
      d = dirty ? today : execFileSync("git", ["log", "-1", "--format=%cs", "--", f], { cwd: root }).toString().trim();
    } catch { /* not a git checkout */ }
    if (!d) { try { d = fs.statSync(path.join(root, f)).mtime.toISOString().slice(0, 10); } catch { /* missing */ } }
    if (d > best) best = d;
  }
  return best || today;
}

// --- 4. HTML helpers
const MARK = "data-prerender";
const attrString = (attrs) => Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(" ");
const tagHtml = ({ tag, attrs }) => `<${tag} ${attrString(attrs)} ${MARK} />`;
const insertInHead = (html, text) => html.replace("</head>", `  ${text}\n</head>`);

/** The page's <head> tags, as HTML */
function applySeo(html, seo) {
  let h = insertInHead(html, `<title ${MARK}>${esc(seo.title)}</title>`);
  for (const d of headTags(seo)) h = insertInHead(h, tagHtml(d));
  if (seo.jsonLd) h = insertInHead(h, `<script type="application/ld+json" ${MARK}>${jsonLdString(seo.jsonLd)}</script>`);
  return h;
}

// The full business record is on every page and stays after React starts (no data-prerender).
const businessJsonLd = jsonLdString({ "@context": "https://schema.org", ...orgFull(serviceCatalog) });
const base = insertInHead(template, `<script type="application/ld+json">${businessJsonLd}</script>`);

// Text shown to visitors without JavaScript, and read by crawlers before scripts run. With
// JavaScript it is hidden from the first paint and replaced when React starts, so nobody
// sees a flash of unstyled text.
const HIDE_RULE = `<style ${MARK}>main[${MARK}]{display:none}</style>\n  <noscript><style>main[${MARK}]{display:block!important}</style></noscript>`;
const shell = (inner) =>
  `<main ${MARK} style="max-width:56rem;margin:0 auto;padding:6rem 1.5rem 4rem;font-family:Manrope,ui-sans-serif,system-ui,sans-serif;line-height:1.6">\n${inner}\n</main>`;
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const crumbHtml = (trail) =>
  `<nav aria-label="Breadcrumb">${[["Home", "/"], ...trail].map(([n, p], i, a) => (i === a.length - 1 ? `<span>${esc(n)}</span>` : link(p, n))).join(" / ")}</nav>`;
const projectLinks = (list) => `<ul>${list.map((p) => `<li>${link(`/projects/${p.id}`, `${String(p.title).trim()}, ${String(p.location).trim()}`)}</li>`).join("")}</ul>`;
const serviceLinks = (list) => `<ul>${list.map((s) => `<li>${link(servicePath(s.slug), s.name)}</li>`).join("")}</ul>`;
const addressHtml = () => {
  const a = BUSINESS.address;
  return `<address>${esc(BRAND)}<br>${esc(a.street)}, ${esc(a.locality)} ${esc(a.postalCode)}, ${esc(a.countryName)}<br>` +
    `Phone: ${link(`tel:${BUSINESS.phone}`, BUSINESS.phoneDisplay)}<br>Email: ${link(`mailto:${BUSINESS.email}`, BUSINESS.email)}</address>`;
};

function projectBody(seo, project) {
  const facts = [["Type", project.type], ["Category", project.category], ["Location", seo.place], ["Area", project.area], ["Year", project.year]]
    .filter(([, v]) => v && String(v).trim());
  return shell(`${crumbHtml([["Projects", "/projects"], [seo.name, ""]])}
<h1>${esc(seo.name)}</h1>
<p>${esc(project.summary || seo.description)}</p>
<dl>${facts.map(([k, v]) => `<dt>${k}</dt><dd>${esc(String(v).trim())}</dd>`).join("")}</dl>
${project.description ? `<p>${esc(project.description)}</p>` : ""}
<h2>More ${BRAND} projects</h2>
${projectLinks(projects.filter((p) => p.id !== project.id))}
<p>${link("/contact", `Contact ${BRAND}`)}</p>`);
}

function serviceBody(service) {
  const sections = service.sections.map((s) =>
    `<h2>${esc(s.h2)}</h2>` +
    (s.paragraphs || []).map((t) => `<p>${esc(t)}</p>`).join("") +
    (s.items || []).map((i) => `<h3>${esc(i.h3)}</h3><p>${esc(i.text)}</p>`).join("")).join("\n");
  const rel = service.projects.map((id) => projectById[id]).filter(Boolean);
  return shell(`${crumbHtml([["Services", "/services"], [service.name, ""]])}
<h1>${esc(service.h1)}</h1>
<p>${esc(service.lead)}</p>
${sections}
${rel.length ? `<h2>Related projects</h2>${projectLinks(rel)}` : ""}
<h2>Related services</h2>
${serviceLinks(service.related.map((s) => serviceBySlug[s]).filter(Boolean))}
<p>${link("/services", "All services")} · ${link("/projects", "All projects")} · ${link("/contact", `Contact ${BRAND}`)}</p>`);
}

const PAGE_BODIES = {
  "/": () => shell(`<h1>${BRAND} — Architecture &amp; Interior Design Studio in Dhaka, Bangladesh</h1>
<p>${esc(pageSeo("/").description)}</p>
<h2>Our services</h2>
${serviceCatalog.map((g) => `<h3>${esc(g.name)}</h3>${serviceLinks(g.services)}`).join("")}
<h2>Portfolio</h2>
${projectLinks(projects)}
<h2>Contact</h2>
${addressHtml()}`),
  "/services": () => shell(`${crumbHtml([["Services", ""]])}
<h1>Design · Build · Supply</h1>
<p>${BRAND} is an architecture, interior design and engineering studio in Dhaka, Bangladesh. Choose any service to see what it covers.</p>
${serviceCatalog.map((g) => `<h2>${esc(g.name)}</h2><p>${esc(g.intro)}</p>${serviceLinks(g.services)}`).join("\n")}`),
  "/projects": () => shell(`${crumbHtml([["Projects", ""]])}
<h1>Projects</h1>
<p>${esc(pageSeo("/projects").description)}</p>
${projectLinks(projects)}`),
  "/studio": () => shell(`${crumbHtml([["Studio", ""]])}
<h1>About ${BRAND}</h1>
<p>${esc(pageSeo("/studio").description)}</p>
<p>${link("/services", "Our services")} · ${link("/projects", "Our projects")} · ${link("/contact", "Contact")}</p>`),
  "/contact": () => shell(`${crumbHtml([["Contact", ""]])}
<h1>Contact ${BRAND}</h1>
${addressHtml()}
<p>${link(BUSINESS.mapUrl, "Open in Google Maps")}</p>`),
  "/news": () => shell(`${crumbHtml([["News & Events", ""]])}
<h1>News &amp; Events</h1>
<p>${esc(pageSeo("/news").description)}</p>`),
};

function render(seo, body, extraHead = "") {
  let h = applySeo(base, seo);
  h = insertInHead(h, HIDE_RULE);
  if (extraHead) h = insertInHead(h, extraHead);
  return h.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

// --- 5. Build everything
fs.rmSync(path.join(dist, "_seo"), { recursive: true, force: true });
fs.mkdirSync(path.join(dist, "_seo/projects"), { recursive: true });
fs.mkdirSync(path.join(dist, "_seo/services"), { recursive: true });
fs.mkdirSync(path.join(dist, "og"), { recursive: true });

const warnings = [];
const check = (id, seo) => {
  if (seo.title.length > 72) warnings.push(`title ${seo.title.length} chars: ${id}`);
  if (seo.description.length > 165) warnings.push(`description ${seo.description.length} chars: ${id}`);
  if (seo.description.length < 70) warnings.push(`description only ${seo.description.length} chars: ${id}`);
};
const seen = new Map();
const unique = (id, seo) => {
  for (const [k, v] of [["title", seo.title], ["description", seo.description]]) {
    const key = `${k}:${v}`;
    if (seen.has(key)) warnings.push(`duplicate ${k} on ${id} and ${seen.get(key)}`);
    else seen.set(key, id);
  }
};

// share image for the whole site: the logo on its own background colour
const logo = await sharp(path.join(root, "public/logo.png")).resize({ height: 500 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: { r: 241, g: 242, b: 236 } } })
  .composite([{ input: logo, gravity: "centre" }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(dist, "og", "studio-dna.jpg"));

// 5a. Main pages. The home page becomes dist/index.html itself (every other address that
//     the server does not know falls back to it); the rest go in dist/_seo/.
const homeHero = builtPath("bashanta-bilash-aerial-04.jpg");
for (const p of PAGE_PATHS) {
  const seo = pageSeo(p, { projects });
  const body = PAGE_BODIES[p]();
  check(p, seo); unique(p, seo);
  if (p === "/") {
    // the first picture of the home page slider is the largest thing on screen: fetch it early
    const preload = `<link rel="preload" as="image" href="${homeHero}" fetchpriority="high" />`;
    fs.writeFileSync(path.join(dist, "index.html"), render(seo, body, preload));
  } else {
    fs.writeFileSync(path.join(dist, "_seo", `${p.slice(1)}.html`), render(seo, body));
  }
}

// 5b. Service pages
for (const service of services) {
  const seo = serviceSeo(service);
  check(service.slug, seo); unique(service.slug, seo);
  for (const id of service.projects) if (!projectById[id]) warnings.push(`service ${service.slug} lists unknown project ${id}`);
  for (const s of service.related) if (!serviceBySlug[s]) warnings.push(`service ${service.slug} lists unknown service ${s}`);
  fs.writeFileSync(path.join(dist, "_seo/services", `${service.slug}.html`), render(seo, serviceBody(service)));
}

// 5c. Project pages
const projectPages = [];
for (const project of projects) {
  // the data file's image imports were swapped for file names above, so these are file names
  const files = [...new Set([project.image, ...(project.images || [])].filter(Boolean))];
  if (!files.length) throw new Error(`Project ${project.id} has no image`);
  const seo = projectSeo(project, files.map(builtUrl));

  await sharp(path.join(root, "src/assets", files[0]))
    .rotate()
    .resize(1200, 630, { fit: "cover", position: "attention" })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(dist, "og", `${project.id}.jpg`));

  check(project.id, seo); unique(project.id, seo);
  fs.writeFileSync(path.join(dist, "_seo/projects", `${project.id}.html`), render(seo, projectBody(seo, project)));
  projectPages.push({ seo, files });
}

// --- 6. Sitemap
const mainFiles = {
  "/": ["src/App.jsx", "src/pages/About.jsx", "src/pages/Project.jsx"],
  "/projects": ["src/pages/FullProject.jsx", "src/data/ProjectsData.js"],
  "/studio": ["src/pages/Studio.jsx"],
  "/services": ["src/pages/Services.jsx", "src/data/servicesData.js"],
  "/news": ["src/pages/News.jsx"],
  "/contact": ["src/pages/ContactPage.jsx"],
};
const projectsMod = lastmod(["src/data/ProjectsData.js", "src/seo/projectSeo.js", "src/components/ProjectDetails.jsx"]);
const servicesMod = lastmod(["src/data/servicesData.js", "src/seo/serviceSeo.js", "src/pages/ServiceDetail.jsx"]);
const urlEntry = (loc, mod, images = []) =>
  `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${mod}</lastmod>\n` +
  images.map((f) => `    <image:image><image:loc>${esc(f)}</image:loc></image:image>\n`).join("") +
  `  </url>`;
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...PAGE_PATHS.map((p) => urlEntry(p === "/" ? `${SITE}/` : `${SITE}${p}`, lastmod(mainFiles[p] || []))),
  ...services.map((s) => urlEntry(`${SITE}${servicePath(s.slug)}`, servicesMod)),
  ...projectPages.map(({ seo, files }) => urlEntry(seo.url, projectsMod, [...new Set(files.slice(0, 5))].map(builtUrl))),
  "</urlset>",
  "",
].join("\n");
fs.writeFileSync(path.join(dist, "sitemap.xml"), xml);

const total = PAGE_PATHS.length + services.length + projectPages.length;
console.log(
  `prerender: ${PAGE_PATHS.length} main pages, ${services.length} service pages, ${projectPages.length} project pages, ` +
  `${projectPages.length + 1} share images, sitemap with ${total} URLs (share image ${SHARE_IMAGE})`
);
warnings.forEach((w) => console.warn("prerender warning:", w));
