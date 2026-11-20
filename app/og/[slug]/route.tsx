import { renderDefaultOg, renderOg } from "@/lib/og";
import { ogPages } from "@/lib/og-pages";

// Per-page Open Graph images, served as static /og/<slug>.png files.
// (A file extension avoids the trailingSlash redirect that extension-less metadata routes get.)
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ogPages).map((key) => ({ slug: `${key}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = ogPages[slug.replace(/\.png$/, "")];
  if (!page) return new Response("Not found", { status: 404 });
  return page.title ? renderOg({ title: page.title, eyebrow: page.eyebrow }) : renderDefaultOg();
}
