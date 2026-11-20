import type { MetadataRoute } from "next";
import { absoluteUrl, isIndexable } from "@/lib/site";

/**
 * DEMO SAFETY: unless NEXT_PUBLIC_INDEXABLE === "true", block all crawling.
 * (Every page also gets <meta name="robots" content="noindex, nofollow"> via lib/seo.ts.)
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
