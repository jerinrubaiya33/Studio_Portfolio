// Search-engine wording for each project page.
//
// Used in two places so they can never disagree:
//   1. src/components/ProjectDetails.jsx  (tags for the live page)
//   2. scripts/prerender.mjs              (tags written into the HTML at build time)
//
// To add a project: add it to src/data/ProjectsData.js, then add an entry below.
// A project without an entry still gets sensible tags built from its own data.
// Only state facts that are in ProjectsData.js. Keep titles near 60-70 characters
// and descriptions under 160.

import { SITE, BRAND, ORG_ID, WEBSITE_ID, orgMinimal, websiteNode } from "./site.js";

export { SITE, BRAND };

// name:        the project / business name people search for
// titleLoc:    area shown straight after the name in the page title
// descriptor:  short phrase describing the work
// place:       location as people write it (standard English spellings)
// description: meta description, written from ProjectsData.js
// title:       optional full title when the pattern does not fit
const SEO = {
  "sushi-samurai": {
    name: "Sushi Samurai",
    titleLoc: "Banani, Dhaka",
    descriptor: "Restaurant Interior Design",
    place: "Banani, Dhaka",
    description:
      "Sushi Samurai in Banani, Dhaka: a 4,500 sq ft Japanese-inspired restaurant interior by Studio DNA with timber battens, ambient lighting and bespoke booths.",
  },
  "bashanta-bilash": {
    name: "Bashanta Bilash Resort",
    titleLoc: "Narayanganj",
    descriptor: "Resort Architecture",
    place: "Tarabo, Kachpur, Narayanganj",
    description:
      "Bashanta Bilash Resort in Tarabo, Narayanganj: a resort landscape by Studio DNA composed around water, pavilions and gardens, on a site of 35+ bigha.",
  },
  "bashanta-interior": {
    name: "Bashanta Bilash Resort Interior",
    titleLoc: "Narayanganj",
    descriptor: "Interior Design",
    place: "Tarabo, Kachpur, Narayanganj",
    title: "Bashanta Bilash Resort Interior, Narayanganj | Studio DNA",
    description:
      "Bashanta Bilash Resort interiors in Tarabo, Narayanganj: suites and gathering spaces by Studio DNA with organic textures, rattan accents and glazed walls.",
  },
  "salton-pharmaceuticals": {
    name: "Salton Pharmaceuticals",
    titleLoc: "Chandpur",
    descriptor: "Master Plan & Facilities",
    place: "Bayek, Sachar, Kachua, Chandpur",
    description:
      "Salton Pharmaceuticals in Kachua, Chandpur: master plan and facilities design by Studio DNA for a 109,240 sq ft green industrial and pharmaceutical development.",
  },
  "bangladesh-eye-hospital": {
    name: "Bangladesh Eye Hospital",
    titleLoc: "Dhanmondi",
    descriptor: "Hospital Design",
    place: "Dhanmondi, Dhaka",
    description:
      "Bangladesh Eye Hospital in Dhanmondi, Dhaka: a 1.5 acre hospital design by Studio DNA planned for patient clarity, accessibility and glare-limiting daylight.",
  },
  "pebbles-showroom": {
    name: "Pebbles Showroom",
    titleLoc: "Gulshan 2, Dhaka",
    descriptor: "Retail Design",
    place: "Gulshan 2, Dhaka",
    description:
      "Pebbles Showroom in Gulshan 2, Dhaka: a 6,500 sq ft clothing showroom by Studio DNA with open interiors, large glazing and exposed brick details.",
  },
  "simin-group-head-office": {
    name: "Simin Group Head Office",
    titleLoc: "Mirpur 12",
    descriptor: "Office Interior",
    place: "Mirpur 12, Dhaka",
    description:
      "Simin Group Head Office in Mirpur 12, Dhaka: a 2,800 sq ft office interior by Studio DNA, designed to be functional, comfortable and professional.",
  },
  "tepanter-dayout-cottage": {
    name: "Tepantor Dayout Cottage",
    titleLoc: "Tarabo",
    descriptor: "Resort Cottage Design",
    place: "Mugrakul, Tarabo",
    description:
      "Tepantor Dayout Cottage in Mugrakul, Tarabo: a countryside retreat by Studio DNA blending vernacular architecture, exposed brick fins and large glazed openings.",
  },
  "icchhedana-resort-cottage": {
    name: "Icchhedana Resort Cottage",
    titleLoc: "Mugrakul",
    descriptor: "Eco Resort Design",
    place: "Mugrakul",
    description:
      "Icchhedana resort cottage in Mugrakul: an eco-inspired retreat by Studio DNA using local materials, large glazing, extended roofs and natural ventilation.",
  },
  "doobshatar-pool-leisure": {
    name: "Doobshatar Pool & Leisure",
    titleLoc: "Mugrakul",
    descriptor: "Pool & Leisure Design",
    place: "Mugrakul",
    description:
      "Doobshatar in Mugrakul: a pool and leisure space by Studio DNA with an open geometric pool, preserved landscaping, brick jali work and exposed brick fins.",
  },
  "kindergarten-madrassa": {
    name: "Kindergarten Madrassa",
    titleLoc: "Purbachal, Dhaka",
    descriptor: "Campus Design",
    place: "Purbachal, Dhaka",
    description:
      "Kindergarten Madrassa in Purbachal, Dhaka: a 22 bigha learning campus by Studio DNA with shaded courtyards, efficient circulation and natural ventilation.",
  },
  "simin-complex": {
    name: "Simin Complex",
    titleLoc: "Nokla, Sherpur",
    descriptor: "Residential Complex Design",
    place: "Nokla, Sherpur",
    description:
      "Simin Complex in Nokla, Sherpur: a private residential complex by Studio DNA balancing privacy, landscape edges and crisp contemporary massing.",
  },
  "shirin-villa": {
    name: "Shirin Villa",
    titleLoc: "Narayanganj",
    descriptor: "Villa Design",
    place: "Kachpur, Narayanganj",
    description:
      "Shirin Villa in Kachpur, Narayanganj: a residence and home-office design proposal by Studio DNA, with dual entries separating work visits from family living.",
  },
  "alibaba-structure": {
    name: "Alibaba Structure",
    titleLoc: "Dhaka",
    descriptor: "Commercial Building Design",
    place: "Dhaka",
    description:
      "Alibaba Structure in Dhaka: an 18,000 sq ft commercial building study by Studio DNA with column-free floorplates for flexible retail and corporate use.",
  },
  "jb-apartment": {
    name: "JB Apartment",
    titleLoc: "Madhabdi, Narsingdi",
    descriptor: "Residential Interior",
    place: "Madhabdi, Narsingdi",
    description:
      "JB Apartment in Madhabdi, Narsingdi: a 12,000 sq ft residential interior by Studio DNA with wood joinery, cove lighting and stone flooring.",
  },
  "akm-restaurant": {
    name: "AKM Restaurant & Convention Center",
    titleLoc: "Gulshan",
    descriptor: "Interior Design",
    place: "Gulshan, Dhaka",
    title: "AKM Restaurant & Convention Center Gulshan — Interior | Studio DNA",
    description:
      "AKM Restaurant & Convention Center in Gulshan, Dhaka: a 4,500 sq ft hospitality interior by Studio DNA for banquets and private dining, with custom brass lighting.",
  },
};

const clean = (v) => String(v ?? "").replace(/\s+/g, " ").trim();
const firstSentences = (text, max = 155) => {
  const t = clean(text);
  return t.length <= max ? t : t.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
};

/**
 * Everything a project page needs for search and sharing.
 * @param project   a record from ProjectsData.js
 * @param imageUrls absolute URLs of the project's own photos, main photo first
 */
export function projectSeo(project, imageUrls = []) {
  const o = SEO[project.id] || {};
  const name = o.name || clean(project.title);
  const place = o.place || clean(project.location);
  const category = clean(project.category) || clean(project.type) || "Project";
  const descriptor = o.descriptor || `${category} Design`;
  const titleLoc = o.titleLoc || place;
  const url = `${SITE}/projects/${project.id}`;
  const ogImage = `${SITE}/og/${project.id}.jpg`;

  const title = o.title || `${name} ${titleLoc} — ${descriptor} | ${BRAND}`;
  const description =
    o.description ||
    firstSentences(`${name} in ${place}: ${project.summary || project.description || category} By ${BRAND}.`);

  const keywords = [
    name,
    `${name} ${titleLoc.split(",")[0]}`,
    `${descriptor.toLowerCase()} ${place.split(",").pop().trim()}`,
    BRAND,
  ].filter((k, i, a) => k && a.indexOf(k) === i);

  const photos = imageUrls.filter((u, i, a) => u && a.indexOf(u) === i).slice(0, 4);
  const year = /^\d{4}$/.test(clean(project.year)) ? clean(project.year) : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      orgMinimal(),
      websiteNode(),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/projects` },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: { "@id": `${url}#primaryimage` },
        about: { "@id": `${url}#project` },
      },
      {
        "@type": "ImageObject",
        "@id": `${url}#primaryimage`,
        url: ogImage,
        contentUrl: ogImage,
        width: 1200,
        height: 630,
        caption: `${name}, ${place}`,
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name,
        url,
        description: clean(project.description || project.summary || description),
        genre: category,
        keywords: keywords.join(", "),
        creator: { "@id": ORG_ID },
        image: [ogImage, ...photos],
        contentLocation: {
          "@type": "Place",
          name: place,
          address: { "@type": "PostalAddress", addressLocality: place, addressCountry: "BD" },
        },
        ...(year ? { dateCreated: year } : {}),
      },
    ],
  };

  return {
    id: project.id,
    name, place, category, url, ogImage, image: ogImage, title, description,
    keywords: keywords.join(", "),
    imageAlt: `${name}, ${place} — ${descriptor.toLowerCase()} by ${BRAND}`,
    jsonLd,
  };
}

