import type { MetadataRoute } from "next";
import { allRoutes } from "@/lib/nav";
import { absoluteUrl } from "@/lib/site";

// Update when content changes meaningfully.
const lastModified = new Date("2026-11-20");

const priority = (path: string) =>
  path === "/" ? 1 : path === "/kitchen-renovation-cost-calgary/" ? 0.9 : path.split("/").length > 3 ? 0.6 : 0.8;

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: path.startsWith("/resources/") && path !== "/resources/" ? "yearly" : "monthly",
    priority: priority(path),
  }));
}
