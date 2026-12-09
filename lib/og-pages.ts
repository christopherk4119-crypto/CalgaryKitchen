/** Open Graph images, served as /og/<key>.png. "default" uses the full PNG logo. */
export const ogPages: Record<string, { title: string; eyebrow: string }> = {
  default: { title: "", eyebrow: "" },
  "kitchen-remodeling": { title: "Kitchen Remodeling & Renovations in Calgary", eyebrow: "Kitchen remodeling" },
  "kitchen-cabinets-calgary": { title: "Kitchen Cabinets in Calgary", eyebrow: "Custom · Semi-custom · IKEA" },
  "kitchen-countertops-calgary": { title: "Kitchen Countertops in Calgary", eyebrow: "Quartz · Granite · Porcelain" },
  "kitchen-islands-calgary": { title: "Kitchen Islands in Calgary", eyebrow: "Custom built & installed" },
  "kitchen-backsplash-calgary": { title: "Kitchen Backsplash Installation in Calgary", eyebrow: "Tile & slab backsplashes" },
  "kitchen-renovation-cost-calgary": { title: "How Much Does a Kitchen Renovation Cost in Calgary?", eyebrow: "Cost guide" },
  "custom-vs-ikea-cabinets-calgary": { title: "Custom vs IKEA Cabinets: Which Is Right for You?", eyebrow: "Cabinet guide" },
  "bathroom-renovation-calgary": { title: "Bathroom Renovations in Calgary", eyebrow: "Full bathroom remodels" },
  "home-renovation-calgary": { title: "Home Renovations in Calgary", eyebrow: "Interior remodeling" },
  projects: { title: "Kitchen Projects & Ideas", eyebrow: "Projects" },
  about: { title: "About Calgary Kitchen Remodeling", eyebrow: "About us" },
  "service-areas": { title: "Kitchen Renovations Across Calgary & Area", eyebrow: "Calgary · Airdrie · Cochrane · Chestermere · Okotoks" },
  contact: { title: "Get a Free Kitchen Renovation Estimate", eyebrow: "Contact" },
  privacy: { title: "Privacy Policy", eyebrow: "Calgary Kitchen Remodeling" },
};

export function ogSlugFor(path: string) {
  const last = path.split("/").filter(Boolean).pop();
  return last && last in ogPages ? last : "default";
}
