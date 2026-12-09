import { absoluteUrl, sameAs, site } from "./site";

export const businessId = `${site.domain}/#business`;
export const websiteId = `${site.domain}/#website`;

const serviceCatalog: [string, string][] = [
  ["Kitchen remodeling", "/kitchen-remodeling"],
  ["Kitchen cabinet installation", "/kitchen-cabinets-calgary"],
  ["Kitchen countertop installation", "/kitchen-countertops-calgary"],
  ["Custom kitchen islands", "/kitchen-islands-calgary"],
  ["Kitchen backsplash installation", "/kitchen-backsplash-calgary"],
  ["Bathroom renovation", "/bathroom-renovation-calgary"],
  ["Home renovation", "/home-renovation-calgary"],
];

const areaServed = site.serviceAreas.map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "AdministrativeArea", name: "Alberta" } }));

/**
 * GeneralContractor (a HomeAndConstructionBusiness subtype), once per page via the root layout.
 * Service-area business: city, region, country only. No street address unless site.address is confirmed.
 * NO AggregateRating / Review — ever copied from Google or on-page testimonials.
 */
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": businessId,
    name: site.name,
    url: absoluteUrl("/"),
    telephone: site.phoneRaw,
    email: site.email,
    image: absoluteUrl("/images/logo-full.png"), // REPLACE with a real photo of the business/crew when supplied
    logo: absoluteUrl("/images/logo-full.png"),
    description: "Kitchen remodeling in Calgary: cabinets, countertops, islands and backsplashes, plus bathroom and home renovations.",
    address: {
      "@type": "PostalAddress",
      ...(site.address ? { streetAddress: site.address.street, postalCode: site.address.postalCode } : {}),
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    areaServed,
    // What the business does, as plain entities answer engines can match questions against.
    knowsAbout: [
      "Kitchen remodeling",
      "Kitchen cabinet installation",
      "IKEA kitchen installation",
      "Quartz and granite countertops",
      "Kitchen islands",
      "Backsplash tile installation",
      "Bathroom renovation",
      "Interior home renovation",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Renovation services",
      itemListElement: serviceCatalog.map(([name, path]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: absoluteUrl(path) } })),
    },
    parentOrganization: { "@type": "Organization", name: site.relatedBusiness.name, ...(site.relatedBusiness.url ? { url: site.relatedBusiness.url } : {}) },
    ...(site.pricing.tiers.budget ? { priceRange: `${site.pricing.tiers.budget}+` } : {}),
    ...(site.established ? { foundingDate: String(site.established) } : {}),
    ...(site.owner ? { founder: { "@type": "Person", name: site.owner } } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": websiteId, name: site.name, url: absoluteUrl("/"), inLanguage: "en-CA", publisher: { "@id": businessId } };
}

/** Service schema. `offers` only when a real starting price is confirmed. */
export function serviceSchema(opts: { name: string; serviceType: string; description: string; path: string; startingPrice?: string }) {
  const price = opts.startingPrice?.replace(/[^0-9.]/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": businessId },
    areaServed,
    ...(price
      ? { offers: { "@type": "Offer", priceCurrency: "CAD", priceSpecification: { "@type": "PriceSpecification", minPrice: Number(price), priceCurrency: "CAD" } } }
      : {}),
  };
}

export type Faq = { q: string; a: string };

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  };
}

/**
 * WebPage node for every page: ties the page to the site and the business, with a real dateModified
 * (from lib/routes.ts). Answer engines use this to judge freshness and who the page is about.
 */
export function webPageSchema(opts: { path: string; name: string; description: string; dateModified: string; answer?: { q: string; a: string } }) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-CA",
    dateModified: opts.dateModified,
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    publisher: { "@id": businessId },
    // The short answer shown at the top of the page, marked as the page's main Q&A.
    ...(opts.answer
      ? { mainEntity: { "@type": "Question", name: opts.answer.q, acceptedAnswer: { "@type": "Answer", text: opts.answer.a } } }
      : {}),
  };
}
