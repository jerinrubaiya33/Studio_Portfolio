// Search tags and structured data for the main pages (not projects or services,
// which have their own files). Used by <SeoHead> and by scripts/prerender.mjs.
import { SITE, BRAND, BUSINESS, SHARE_IMAGE, orgMinimal, websiteNode, WEBSITE_ID, ORG_ID } from "./site.js";
import { services } from "../data/servicesData.js";

const crumbs = (id, trail) => ({
  "@type": "BreadcrumbList",
  "@id": `${SITE}${id}#breadcrumb`,
  itemListElement: trail.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: url })),
});

const IMAGE_ALT = `${BRAND} — architecture and interior design studio in Dhaka, Bangladesh`;

const DEFS = {
  "/": {
    title: "Studio DNA | Architecture & Interior Design Studio in Dhaka, Bangladesh",
    description:
      "Studio DNA is an architecture, interior design and engineering studio in Dhaka, Bangladesh: architectural design, approvals, construction and material supply.",
    keywords:
      "architect studio Dhaka, architecture firm Bangladesh, interior design company Dhaka, architectural design Bangladesh, Studio DNA, Studio DNA BD",
    type: "WebPage",
  },
  "/services": {
    title: "Design, Build & Supply Services in Dhaka, Bangladesh | Studio DNA",
    description: `Architectural, structural and MEP design, approvals, construction, interior fit-out and material supply: ${services.length} services from Studio DNA in Dhaka and across Bangladesh.`,
    keywords:
      "architecture services Dhaka, architectural design Bangladesh, interior fit-out Dhaka, construction company Bangladesh, building design services BD, Studio DNA",
    type: "CollectionPage",
    trail: [["Services", "/services"]],
  },
  "/projects": {
    title: "Architecture & Interior Design Projects in Bangladesh | Studio DNA",
    description:
      "Explore Studio DNA's architecture and interior design projects across Bangladesh: resorts, hospitals, campuses, restaurants, offices, villas and industrial sites.",
    keywords: "architecture projects Bangladesh, interior design projects Dhaka, architect portfolio Dhaka, Studio DNA projects",
    type: "CollectionPage",
    trail: [["Projects", "/projects"]],
  },
  "/studio": {
    title: "About Studio DNA | Architecture & Design Studio in Dhaka",
    description:
      "Meet the people, philosophy and working process behind Studio DNA — an architecture, interior design and engineering studio in Dhaka, Bangladesh.",
    keywords: "about Studio DNA, architecture studio Dhaka, architects Bangladesh, design studio BD",
    type: "AboutPage",
    trail: [["Studio", "/studio"]],
  },
  "/contact": {
    title: "Contact Studio DNA | Architects in Dhaka, Bangladesh",
    description: `Contact Studio DNA, an architecture and interior design studio at Mannan Plaza, South Keraniganj, Dhaka. Call ${BUSINESS.phoneDisplay} or email ${BUSINESS.email}.`,
    keywords: "contact architect Dhaka, architecture studio Dhaka address, Studio DNA contact, Studio DNA phone",
    type: "ContactPage",
    trail: [["Contact", "/contact"]],
    withBusiness: true,
  },
  "/news": {
    title: "Before You Build | Seminar Registration - Studio DNA",
    description:
      "Before You Build, a Studio DNA seminar: plan smarter, build better and avoid costly blind spots before construction starts.",
    type: "WebPage",
    trail: [["News & Events", "/news"]],
  },
};

export const PAGE_PATHS = Object.keys(DEFS);

/**
 * @param path  a key of DEFS, e.g. "/services"
 * @param ctx   { projects } needed only for the /projects list
 */
export function pageSeo(path, ctx = {}) {
  const d = DEFS[path];
  if (!d) throw new Error(`No SEO definition for ${path}`);
  const url = path === "/" ? `${SITE}/` : `${SITE}${path}`;
  const graph = [orgMinimal(), websiteNode()];

  if (d.trail) graph.push(crumbs(path, [["Home", `${SITE}/`], ...d.trail.map(([n, p]) => [n, `${SITE}${p}`])]));

  const page = {
    "@type": d.type,
    "@id": `${url}#webpage`,
    url,
    name: d.title,
    description: d.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
  };
  if (d.trail) page.breadcrumb = { "@id": `${SITE}${path}#breadcrumb` };

  if (path === "/services") {
    page.mainEntity = {
      "@type": "ItemList",
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        url: `${SITE}/services/${s.slug}`,
      })),
    };
  }
  if (path === "/projects" && ctx.projects) {
    page.mainEntity = {
      "@type": "ItemList",
      itemListElement: ctx.projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: String(p.title).trim(),
        url: `${SITE}/projects/${p.id}`,
      })),
    };
  }
  if (d.withBusiness) page.about = { "@id": ORG_ID };
  graph.push(page);

  return {
    path,
    title: d.title,
    description: d.description,
    keywords: d.keywords,
    url,
    image: SHARE_IMAGE,
    imageAlt: IMAGE_ALT,
    jsonLd: { "@context": "https://schema.org", "@graph": graph },
  };
}
