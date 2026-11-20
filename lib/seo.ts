import type { Metadata } from "next";
import { ogPages, ogSlugFor } from "./og-pages";
import { isIndexable, site } from "./site";

type PageMeta = {
  /** ≤60 chars, keyword first. Used as-is (no template suffix). */
  title: string;
  /** ≤155 chars, with a call to action. */
  description: string;
  /** Path with trailing slash, e.g. "/cabinets/" */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export const robotsMeta: Metadata["robots"] = isIndexable
  ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
  : { index: false, follow: false, googleBot: { index: false, follow: false } };

export function buildMetadata({ title, description, path, type = "website", publishedTime, modifiedTime }: PageMeta): Metadata {
  if (process.env.NODE_ENV !== "production") {
    if (title.length > 60) console.warn(`[seo] title > 60 chars (${title.length}) on ${path}: ${title}`);
    if (description.length > 155) console.warn(`[seo] description > 155 chars (${description.length}) on ${path}`);
  }
  const slug = ogSlugFor(path);
  const image = {
    url: `/og/${slug}.png`,
    width: 1200,
    height: 630,
    alt: ogPages[slug].title || `${site.name} logo`,
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: robotsMeta,
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_CA",
      type,
      images: [image],
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [`${site.owner}, ${site.name}`] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
