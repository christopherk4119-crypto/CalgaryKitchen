/** Open Graph image definitions. Key = slug used in /og/<key>.png. "default" uses the full PNG logo. */
export const ogPages: Record<string, { title: string; eyebrow: string }> = {
  default: { title: "", eyebrow: "" },
  "kitchen-renovations": { title: "Kitchen Renovations in Calgary", eyebrow: "Kitchen renovations & remodeling" },
  cabinets: { title: "Kitchen Cabinet Installation & Replacement", eyebrow: "Cabinets · Calgary" },
  "countertops-backsplashes": { title: "Countertops & Backsplashes in Calgary", eyebrow: "Quartz · Granite · Porcelain · Tile" },
  "kitchen-renovation-cost-calgary": { title: "How Much Does a Kitchen Renovation Cost in Calgary?", eyebrow: "Cost guide" },
  gallery: { title: "Kitchen Renovation Gallery", eyebrow: "Ideas & inspiration" },
  about: { title: "About Calgary Kitchen Remodeling", eyebrow: "A division of Handyman Calgary NW" },
  contact: { title: "Request a Free Kitchen Renovation Estimate", eyebrow: "Contact" },
  "service-areas": { title: "Kitchen Renovations Across Calgary & Area", eyebrow: "Calgary · Airdrie · Cochrane · Chestermere · Okotoks" },
  resources: { title: "Kitchen Renovation Resources", eyebrow: "Guides & checklists" },
  "quartz-vs-granite-countertops": { title: "Quartz vs Granite vs Porcelain Countertops", eyebrow: "Resources" },
  "ikea-vs-custom-kitchen-cabinets": { title: "IKEA vs Semi-Custom vs Custom Kitchen Cabinets", eyebrow: "Resources" },
  "kitchen-renovation-planning-checklist": { title: "Kitchen Renovation Planning Checklist", eyebrow: "Resources" },
};

/** "/resources/quartz-vs-granite-countertops/" → "quartz-vs-granite-countertops"; "/" → "default" */
export function ogSlugFor(path: string) {
  const last = path.split("/").filter(Boolean).pop();
  return last && last in ogPages ? last : "default";
}
