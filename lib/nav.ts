export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/kitchen-renovations/", label: "Kitchen Renovations" },
  { href: "/cabinets/", label: "Cabinets" },
  { href: "/countertops-backsplashes/", label: "Countertops & Backsplashes" },
  { href: "/kitchen-renovation-cost-calgary/", label: "Costs" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export const serviceLinks: NavItem[] = [
  { href: "/kitchen-renovations/", label: "Kitchen Renovations" },
  { href: "/cabinets/", label: "Cabinet Installation & Replacement" },
  { href: "/countertops-backsplashes/", label: "Countertops & Backsplashes" },
  { href: "/kitchen-renovations/#plumbing-electrical", label: "Plumbing & Electrical" },
  { href: "/kitchen-renovations/#lighting-flooring", label: "Lighting & Flooring" },
  { href: "/kitchen-renovations/#design-project-management", label: "Design & Project Management" },
];

export const resourceLinks: NavItem[] = [
  { href: "/kitchen-renovation-cost-calgary/", label: "Kitchen Renovation Cost Guide" },
  { href: "/resources/quartz-vs-granite-countertops/", label: "Quartz vs Granite vs Porcelain" },
  { href: "/resources/ikea-vs-custom-kitchen-cabinets/", label: "IKEA vs Custom Cabinets" },
  { href: "/resources/kitchen-renovation-planning-checklist/", label: "Renovation Planning Checklist" },
  { href: "/resources/", label: "All Resources" },
  { href: "/gallery/", label: "Kitchen Gallery" },
];

export const areaLinks: NavItem[] = [
  { href: "/service-areas/#calgary", label: "Calgary (NW, NE, SW, SE)" },
  { href: "/service-areas/#airdrie", label: "Airdrie" },
  { href: "/service-areas/#cochrane", label: "Cochrane" },
  { href: "/service-areas/#chestermere", label: "Chestermere" },
  { href: "/service-areas/#okotoks", label: "Okotoks" },
];

/** Every static route, used for the sitemap. */
export const allRoutes = [
  "/",
  "/kitchen-renovations/",
  "/cabinets/",
  "/countertops-backsplashes/",
  "/kitchen-renovation-cost-calgary/",
  "/gallery/",
  "/about/",
  "/contact/",
  "/service-areas/",
  "/resources/",
  "/resources/quartz-vs-granite-countertops/",
  "/resources/ikea-vs-custom-kitchen-cabinets/",
  "/resources/kitchen-renovation-planning-checklist/",
];

export const serviceOptions = [
  "Full kitchen renovation",
  "Cabinet installation & replacement",
  "Countertops & backsplashes",
  "Plumbing & electrical",
  "Lighting & flooring",
  "Design & project management",
  "Not sure yet",
];
