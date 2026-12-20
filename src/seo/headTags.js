// One description of the tags every page needs, used by both
//   - <SeoHead> (the live page, via react-helmet-async) and
//   - scripts/prerender.mjs (the same tags written into the HTML at build time),
// so the two can never disagree.
//
// `seo` shape: { title, description, keywords?, url, image, imageAlt, jsonLd? }

export function headTags(seo) {
  const tags = [
    { tag: "meta", key: "name:description", attrs: { name: "description", content: seo.description } },
    ...(seo.keywords ? [{ tag: "meta", key: "name:keywords", attrs: { name: "keywords", content: seo.keywords } }] : []),
    { tag: "link", key: "rel:canonical", attrs: { rel: "canonical", href: seo.url } },
    { tag: "meta", key: "property:og:type", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", key: "property:og:title", attrs: { property: "og:title", content: seo.title } },
    { tag: "meta", key: "property:og:description", attrs: { property: "og:description", content: seo.description } },
    { tag: "meta", key: "property:og:url", attrs: { property: "og:url", content: seo.url } },
    { tag: "meta", key: "property:og:image", attrs: { property: "og:image", content: seo.image } },
    { tag: "meta", key: "property:og:image:width", attrs: { property: "og:image:width", content: "1200" } },
    { tag: "meta", key: "property:og:image:height", attrs: { property: "og:image:height", content: "630" } },
    { tag: "meta", key: "property:og:image:alt", attrs: { property: "og:image:alt", content: seo.imageAlt } },
    { tag: "meta", key: "name:twitter:title", attrs: { name: "twitter:title", content: seo.title } },
    { tag: "meta", key: "name:twitter:description", attrs: { name: "twitter:description", content: seo.description } },
    { tag: "meta", key: "name:twitter:image", attrs: { name: "twitter:image", content: seo.image } },
    { tag: "meta", key: "name:twitter:image:alt", attrs: { name: "twitter:image:alt", content: seo.imageAlt } },
  ];
  return tags;
}

/** JSON text safe to place inside a <script> element */
export const jsonLdString = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");
