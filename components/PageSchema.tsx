import JsonLd from "./JsonLd";
import { route } from "@/lib/routes";
import { webPageSchema } from "@/lib/schema";

/** WebPage JSON-LD for a route, dated from its lastmod in lib/routes.ts. */
export default function PageSchema({ path, name, description, answer }: { path: string; name: string; description: string; answer?: { q: string; a: string } }) {
  return <JsonLd data={webPageSchema({ path, name, description, dateModified: route(path).lastmod, answer })} />;
}
