/**
 * EVERY business fact lives here. Titles, schema, footer, phone links and the form all read from it.
 *
 * RULE: an empty value ("", null, [], {}) means "not confirmed", and whatever depends on it
 * does NOT render. No placeholders ever reach a live page. Unconfirmed items are listed in
 * NEEDS-CONFIRMATION.md.
 */
export const site = {
  name: "Calgary Kitchen Remodeling",
  domain: "https://calgarykitchenremodeling.ca", // THE canonical host (non-www). Everything reads this: canonicals, sitemap, robots, schema, OG, llms.txt, www redirect, IndexNow.
  /**
   * Quote form endpoint (Formspree). The browser posts here directly; Formspree emails the submission
   * to the address set in the Formspree dashboard and keeps every submission in its archive.
   */
  formEndpoint: "https://formspree.io/f/xqpbeowr",
  phone: "(825) 454-7888",
  phoneRaw: "+18254547888",
  email: "handymancalgarynw@gmail.com", // quote-form submissions are sent here

  owner: "", // NEEDS CONFIRMATION
  established: null as number | null, // NEEDS CONFIRMATION — year
  licensed: null as string | null, // NEEDS CONFIRMATION — licence number if any
  insured: null as boolean | null, // NEEDS CONFIRMATION
  warranty: "", // NEEDS CONFIRMATION — length and what it covers, e.g. "2-year workmanship warranty"
  priceFloor: "", // NEEDS CONFIRMATION — e.g. "Kitchens from $X"
  locallyOwned: null as boolean | null, // NEEDS CONFIRMATION — "Calgary owned"
  hours: "", // NEEDS CONFIRMATION — e.g. "Mon–Fri 8 am – 6 pm"
  responseTime: "", // NEEDS CONFIRMATION — e.g. "within one business day" (shown after a form submit)

  // Service-area business, no showroom. If a public address exists, add it.
  address: null as null | { street: string; postalCode: string }, // NEEDS CONFIRMATION
  city: "Calgary",
  region: "AB",
  country: "CA",
  serviceAreas: ["Calgary", "Airdrie", "Cochrane", "Chestermere", "Okotoks"], // CONFIRM

  relatedBusiness: {
    name: "Handyman Calgary NW",
    url: "", // NEEDS CONFIRMATION
  },

  social: {} as Record<string, string>, // NEEDS CONFIRMATION — e.g. { facebook: "https://..." }
  gbpUrl: "", // NEEDS CONFIRMATION — Google Business Profile

  /**
   * Prices. Every number must come from the owner — he has to honour whatever the site says.
   * Empty string = section shows no number (explains cost drivers instead).
   */
  pricing: {
    tiers: { budget: "", midRange: "", highEnd: "" }, // e.g. "$25,000 – $40,000"
    cabinets: "", // starting price, e.g. "$X"
    countertops: "",
    islands: "",
    backsplash: "",
    bathroom: "",
    homeRenovation: "",
  },

  /** Real projects only (photos + optional real numbers). Empty until supplied. */
  projects: [] as {
    slug: string;
    title: string;
    community: string;
    summary: string;
    cost?: string;
    before?: { src: string; alt: string; width: number; height: number };
    after: { src: string; alt: string; width: number; height: number };
  }[],

  /** Real, named reviews only. Empty until supplied. */
  testimonials: [] as { name: string; community: string; text: string; source?: string }[],
};

export const telHref = `tel:${site.phoneRaw}`;
export const mailHref = `mailto:${site.email}`;
export const absoluteUrl = (path = "/") => new URL(path, site.domain).toString();
export const has = (v: unknown) =>
  v !== null && v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0) && !(typeof v === "object" && !Array.isArray(v) && Object.keys(v as object).length === 0);

/** sameAs profile URLs for schema: Business Profile + socials, only those that exist. */
export const sameAs = [site.gbpUrl, ...Object.values(site.social), site.relatedBusiness.url].filter(Boolean);

/** Years in business, only if the founding year is confirmed. */
export const yearsInBusiness = site.established ? new Date().getFullYear() - site.established : null;

/** Confirmed trust claims, in priority order. Nothing unconfirmed ever appears. */
export function trustClaims(): string[] {
  const out: string[] = [];
  if (site.locallyOwned) out.push("Calgary owned");
  if (site.licensed && site.insured) out.push("Licensed & insured");
  else if (site.licensed) out.push("Licensed");
  else if (site.insured) out.push("Fully insured");
  if (yearsInBusiness && yearsInBusiness > 0) out.push(`${yearsInBusiness}+ years in business`);
  if (site.warranty) out.push(site.warranty);
  return out;
}

/**
 * Search-engine visibility. Indexable everywhere EXCEPT Vercel preview deployments
 * (VERCEL_ENV === "preview"), so *.vercel.app previews never compete with the real domain.
 * NEXT_PUBLIC_NOINDEX=true forces noindex anywhere (e.g. a staging domain).
 */
export const isIndexable = process.env.VERCEL_ENV !== "preview" && process.env.NEXT_PUBLIC_NOINDEX !== "true";
