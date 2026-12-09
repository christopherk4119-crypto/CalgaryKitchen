import { services } from "@/content/services";
import { routes } from "@/lib/routes";
import { absoluteUrl, site, trustClaims } from "@/lib/site";

// /llms.txt (llmstxt.org): a plain-Markdown map of the site for AI assistants and answer engines.
// Generated from the same sources as the pages, so it can't drift. Only confirmed facts.
export const dynamic = "force-static";

const summaries: Record<string, string> = {
  "/": "Homepage: services overview, how it works, service areas, FAQ.",
  "/kitchen-remodeling": "Kitchen renovations and remodeling in Calgary: layout, cabinets, counters, islands, backsplash, flooring, lighting, trades.",
  "/custom-vs-ikea-cabinets-calgary": "Guide comparing IKEA, semi-custom and custom kitchen cabinets.",
  "/kitchen-renovation-cost-calgary": "Guide to kitchen renovation cost in Calgary: budget, mid-range and high-end levels, cost drivers, ways to save.",
  "/projects": "Projects and kitchen style ideas.",
  "/about": `About ${site.name}, a division of ${site.relatedBusiness.name}.`,
  "/service-areas": `Service areas: ${site.serviceAreas.join(", ")}.`,
  "/contact": "Request a free estimate (form with photo upload) or call.",
  "/privacy": "Privacy policy.",
};
for (const s of services) summaries[s.path] = s.description.replace(/\s*Call \(.*$/, "");

export function GET() {
  const claims = trustClaims();
  const line = (path: string) => `- [${routes.find((r) => r.path === path)!.label}](${absoluteUrl(path)}): ${summaries[path] ?? ""}`;
  const group = (g: string) => routes.filter((r) => r.group === g).map((r) => line(r.path));
  const body = [
    `# ${site.name}`,
    "",
    `> Kitchen remodeling contractor in Calgary, Alberta, Canada, and a division of ${site.relatedBusiness.name}. Kitchen renovations, cabinets (custom, semi-custom and IKEA), countertops, islands and backsplashes, plus bathroom and interior home renovations. Free in-home estimates.`,
    "",
    `- Phone: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Service area: ${site.serviceAreas.join(", ")} (Alberta)`,
    ...(claims.length ? [`- ${claims.join(" · ")}`] : []),
    ...(site.hours ? [`- Hours: ${site.hours}`] : []),
    "",
    "## Kitchen remodeling",
    ...group("kitchen"),
    "",
    "## Other renovation services",
    ...group("service"),
    "",
    "## Company",
    line("/"),
    ...group("company"),
    "",
    "## Optional",
    ...group("legal"),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
