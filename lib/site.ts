/**
 * ALL business data lives here. Every phone number, email and name on the site
 * reads from this file, so you only have to change it once.
 */
export const site = {
  name: "Calgary Kitchen Remodeling",
  legalName: "", // CONFIRM WITH CLIENT
  tagline: "Beautiful kitchens. Built for Calgary homes.",
  url: "https://calgarykitchenremodeling.ca",
  phoneDisplay: "(403) 555-0123", // PLACEHOLDER — REPLACE WITH REAL NUMBER
  phoneE164: "+14035550123", // PLACEHOLDER
  email: "info@calgarykitchenremodeling.ca", // PLACEHOLDER — CONFIRM
  city: "Calgary",
  region: "AB",
  country: "CA",
  areas: ["Calgary", "Airdrie", "Cochrane", "Chestermere", "Okotoks"],
  hours: "", // CONFIRM WITH CLIENT, e.g. "Mon–Fri 8:00 am – 5:00 pm"
  parent: { name: "Handyman Calgary NW", url: "https://handymancalgarynw.com/" },
  owner: "Cam",
  social: [] as string[], // ADD WHEN AVAILABLE (full profile URLs, used for schema sameAs)
  priceRange: "$$$", // PLACEHOLDER — CONFIRM WITH CLIENT
} as const;

/** Shown wherever hours would appear until the client confirms them. */
export const hoursLabel = site.hours || "Hours: to be confirmed";

/** Demo safety switch. Only the live production domain should set this to "true". */
export const isIndexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const telHref = `tel:${site.phoneE164}`;
export const mailHref = `mailto:${site.email}`;

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
