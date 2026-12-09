import type { MetadataRoute } from "next";
import { absoluteUrl, isIndexable } from "@/lib/site";

// User-Agent: *, Allow: /, one Sitemap line on the canonical host. No Host line.
// Vercel preview deployments (and NEXT_PUBLIC_NOINDEX=true) get Disallow: / instead.
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: absoluteUrl("/sitemap.xml") };
}
