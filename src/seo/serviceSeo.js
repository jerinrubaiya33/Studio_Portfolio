// Search tags and structured data for a service page (/services/<slug>).
import { SITE, BRAND, WEBSITE_ID, ORG_ID, SHARE_IMAGE, orgMinimal, websiteNode } from "./site.js";
import { serviceGroups } from "../data/servicesData.js";

export const servicePath = (slug) => `/services/${slug}`;

export function serviceSeo(service) {
  const url = `${SITE}${servicePath(service.slug)}`;
  const group = serviceGroups.find((g) => g.id === service.group);
  const lower = service.name.toLowerCase();
  const keywords = [
    `${lower} Dhaka`,
    `${lower} Bangladesh`,
    `${lower} Bangladesh BD`,
    BRAND,
  ].join(", ");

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
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: service.title,
        description: service.description,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        about: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        category: group ? group.name : undefined,
        description: service.lead,
        url,
        provider: { "@id": ORG_ID },
        areaServed: [
          { "@type": "City", name: "Dhaka" },
          { "@type": "Country", name: "Bangladesh" },
        ],
      },
    ],
  };

  return {
    slug: service.slug,
    title: service.title,
    description: service.description,
    keywords,
    url,
    image: SHARE_IMAGE,
    imageAlt: `${BRAND} — ${service.name} in Dhaka, Bangladesh`,
    jsonLd,
  };
}
