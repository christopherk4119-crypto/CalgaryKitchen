import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { absoluteUrl, site } from "@/lib/site";

// Generated from lib/routes.ts. lastmod = each page's real last-edit date (kept in that file), never build time.
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: r.path === "/" ? site.domain : absoluteUrl(r.path) /* matches the homepage canonical exactly */, lastModified: new Date(`${r.lastmod}T00:00:00Z`) }));
}
