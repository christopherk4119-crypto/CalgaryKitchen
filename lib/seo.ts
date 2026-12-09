import type { Metadata } from "next";
import { ogPages, ogSlugFor } from "./og-pages";
import { absoluteUrl, isIndexable, site } from "./site";

type PageMeta = {
  /** Under 60 chars. Brand only on the homepage and About. */
  title: string;
  /** 120–155 chars: what + where + price hook (if confirmed) + phone. */
  description: string;
  /** Route path without trailing slash, e.g. "/kitchen-cabinets-calgary" */
  path: string;
};

export const robotsMeta: Metadata["robots"] = isIndexable
  ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
  : { index: false, follow: false };

/** Every page calls this in its own `metadata` export. Nothing is inherited from the homepage. */
export function buildMetadata({ title, description, path }: PageMeta): Metadata {
  if (title.length > 60) throw new Error(`[seo] title over 60 chars (${title.length}) on ${path}: ${title}`);
  if (description.length < 120 || description.length > 155)
    throw new Error(`[seo] description must be 120–155 chars (${description.length}) on ${path}`);
  const canonical = absoluteUrl(path); // absolute, canonical host, the page's own path
  const slug = ogSlugFor(path);
  const image = { url: absoluteUrl(`/og/${slug}.png`), width: 1200, height: 630, alt: ogPages[slug].title || `${site.name} logo` };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: robotsMeta,
    openGraph: { title, description, url: canonical, siteName: site.name, locale: "en_CA", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** Phone formatted for meta descriptions. */
export const phone = site.phone;
