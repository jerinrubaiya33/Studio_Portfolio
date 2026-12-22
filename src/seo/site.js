// Business facts used in search data (structured data, contact details, social profiles).
// Every value here is copied from the live site (footer, contact page, social links).
// If any of it changes, change it here and in Google Business Profile so they match exactly.

export const SITE = "https://sdnabd.com";
export const BRAND = "Studio DNA";

export const BUSINESS = {
  name: BRAND,
  alternateNames: ["Studio DNA BD", "sdnabd"],
  phoneDisplay: "+880 1313-711 661",
  phone: "+8801313711661",
  email: "info@sdnabd.com",
  address: {
    street: "Suite 5, Level 1, Janani Mannan Plaza, Bashundhara River View, Osudh Factory Mor, South Keraniganj",
    locality: "Dhaka",
    postalCode: "1311",
    country: "BD",
    countryName: "Bangladesh",
  },
  // Pin position of the "Studio DNA" Google Maps listing
  geo: { latitude: 23.6774307, longitude: 90.4284213 },
  mapUrl: "https://maps.app.goo.gl/bnV5cCQyhWhZDGNa6",
  sameAs: [
    "https://www.facebook.com/studio.dna.bd/",
    "https://www.instagram.com/studio.dna.bd/",
    "https://www.linkedin.com/company/studio-dna-bd",
    "https://www.youtube.com/@StudioDNAbd",
  ],
};

export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const SHARE_IMAGE = `${SITE}/og/studio-dna.jpg`;

/** Short reference used on every page that points back to the business. */
export const orgMinimal = () => ({
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: BRAND,
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
});

export const websiteNode = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: BRAND,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
});

/**
 * The full local-business record, used on the home and contact pages.
 * `catalog` is the list of service groups from servicesData.js.
 */
export function orgFull(catalog) {
  const a = BUSINESS.address;
  return {
    ...orgMinimal(),
    alternateName: BUSINESS.alternateNames,
    image: [SHARE_IMAGE, `${SITE}/logo.png`],
    description:
      "Studio DNA is an architecture, interior design and engineering studio in Dhaka, Bangladesh, offering architectural design, specialist engineering design, approvals, construction, fit-out and material supply.",
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.locality,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: BUSINESS.geo.latitude, longitude: BUSINESS.geo.longitude },
    hasMap: BUSINESS.mapUrl,
    areaServed: [
      { "@type": "City", name: "Dhaka" },
      { "@type": "Country", name: "Bangladesh" },
    ],
    sameAs: BUSINESS.sameAs,
    knowsAbout: catalog.flatMap((g) => g.services.map((s) => s.name)),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${BRAND} services`,
      itemListElement: catalog.map((g) => ({
        "@type": "OfferCatalog",
        name: g.name,
        itemListElement: g.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: `${SITE}/services/${s.slug}` },
        })),
      })),
    },
  };
}
