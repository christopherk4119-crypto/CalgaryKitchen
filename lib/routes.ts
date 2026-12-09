/**
 * THE route list. Sitemap, nav, footer and the homepage service pills are all built from it,
 * so a page can't exist without being in the sitemap.
 *
 * lastmod = the real date the page's content last changed. Update it when you edit a page.
 * Never use the build time.
 */
export type RouteInfo = {
  path: string;
  label: string; // nav / link label
  group: "main" | "kitchen" | "service" | "company" | "legal";
  lastmod: string; // YYYY-MM-DD
};

export const routes: RouteInfo[] = [
  { path: "/", label: "Home", group: "main", lastmod: "2026-12-09" },
  { path: "/kitchen-remodeling", label: "Kitchen Remodeling", group: "kitchen", lastmod: "2026-12-09" },
  { path: "/kitchen-cabinets-calgary", label: "Kitchen Cabinets", group: "kitchen", lastmod: "2026-12-09" },
  { path: "/kitchen-countertops-calgary", label: "Countertops", group: "kitchen", lastmod: "2026-12-09" },
  { path: "/kitchen-islands-calgary", label: "Kitchen Islands", group: "kitchen", lastmod: "2026-12-09" },
  { path: "/kitchen-backsplash-calgary", label: "Backsplashes", group: "kitchen", lastmod: "2026-12-09" },
  { path: "/custom-vs-ikea-cabinets-calgary", label: "Custom vs IKEA Cabinets", group: "kitchen", lastmod: "2026-12-09" },
  { path: "/kitchen-renovation-cost-calgary", label: "Kitchen Renovation Cost", group: "kitchen", lastmod: "2026-12-09" },
  { path: "/bathroom-renovation-calgary", label: "Bathroom Renovations", group: "service", lastmod: "2026-12-09" },
  { path: "/home-renovation-calgary", label: "Home Renovations", group: "service", lastmod: "2026-12-09" },
  { path: "/projects", label: "Projects", group: "company", lastmod: "2026-12-09" },
  { path: "/about", label: "About", group: "company", lastmod: "2026-12-09" },
  { path: "/service-areas", label: "Service Areas", group: "company", lastmod: "2026-12-09" },
  { path: "/contact", label: "Contact", group: "company", lastmod: "2026-12-09" },
  { path: "/privacy", label: "Privacy Policy", group: "legal", lastmod: "2026-12-09" },
];

export const route = (path: string) => {
  const r = routes.find((x) => x.path === path);
  if (!r) throw new Error(`Unknown route ${path}`);
  return r;
};

/** Kitchen spokes (the hub's children), in display order. */
export const kitchenSpokes = [
  "/kitchen-cabinets-calgary",
  "/kitchen-countertops-calgary",
  "/kitchen-islands-calgary",
  "/kitchen-backsplash-calgary",
].map(route);

/** Desktop nav. "Kitchen Remodeling" opens a dropdown with the kitchen pages. */
export const nav = {
  kitchen: { ...route("/kitchen-remodeling"), children: [route("/kitchen-remodeling"), ...kitchenSpokes, route("/custom-vs-ikea-cabinets-calgary")] },
  items: [
    route("/bathroom-renovation-calgary"),
    route("/home-renovation-calgary"),
    { ...route("/kitchen-renovation-cost-calgary"), label: "Costs" },
    route("/projects"),
    route("/about"),
    route("/contact"),
  ],
};

/** Old URLs (first demo build) → their replacements. Applied as 301s in next.config.ts. */
export const legacyRedirects: [string, string][] = [
  ["/kitchen-renovations", "/kitchen-remodeling"],
  ["/cabinets", "/kitchen-cabinets-calgary"],
  ["/countertops-backsplashes", "/kitchen-countertops-calgary"],
  ["/gallery", "/projects"],
  ["/resources", "/kitchen-remodeling"],
  ["/resources/quartz-vs-granite-countertops", "/kitchen-countertops-calgary"],
  ["/resources/ikea-vs-custom-kitchen-cabinets", "/custom-vs-ikea-cabinets-calgary"],
  ["/resources/kitchen-renovation-planning-checklist", "/kitchen-renovation-cost-calgary"],
];
