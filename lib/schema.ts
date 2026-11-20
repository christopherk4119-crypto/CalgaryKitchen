import { absoluteUrl, site } from "./site";

export const businessId = `${site.url}/#business`;
export const websiteId = `${site.url}/#website`;

export const areaServed = site.areas.map((name) => ({
  "@type": "City",
  name,
  containedInPlace: { "@type": "AdministrativeArea", name: "Alberta" },
}));

/** Site-wide LocalBusiness. NO street address, NO ratings/reviews (none exist yet). */
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": businessId,
    name: site.name,
    ...(site.legalName ? { legalName: site.legalName } : {}),
    url: site.url,
    logo: absoluteUrl("/images/logo-full.png"), // REPLACE WITH VECTOR/TRANSPARENT LOGO WHEN AVAILABLE
    image: absoluteUrl("/images/calgary-kitchen-renovation-hero.jpg"),
    description:
      "Kitchen renovations and remodeling in Calgary, Alberta: full remodels, cabinets, countertops, backsplashes, lighting and flooring.",
    telephone: site.phoneE164,
    email: site.email,
    priceRange: site.priceRange, // PLACEHOLDER — CONFIRM WITH CLIENT
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    areaServed,
    parentOrganization: { "@type": "Organization", name: site.parent.name, url: site.parent.url },
    // openingHoursSpecification: [ // CONFIRM WITH CLIENT, then uncomment
    //   { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "08:00", closes: "17:00" },
    // ],
    sameAs: [...site.social], // ADD SOCIAL PROFILE URLS IN lib/site.ts WHEN AVAILABLE
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: site.url,
    inLanguage: "en-CA",
    publisher: { "@id": businessId },
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": businessId },
    areaServed,
  };
}

export type Faq = { q: string; a: string };

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: absoluteUrl(opts.path),
    url: absoluteUrl(opts.path),
    image: absoluteUrl(opts.image),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    inLanguage: "en-CA",
    author: { "@type": "Person", name: `${site.owner}, ${site.name}`, worksFor: { "@id": businessId } },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: absoluteUrl("/images/logo-full.png") },
    },
  };
}
