import { absoluteUrl, sameAs, site } from "./site";

export const businessId = `${site.domain}/#business`;
export const websiteId = `${site.domain}/#website`;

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
