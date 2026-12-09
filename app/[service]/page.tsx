import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { services, servicesByPath } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

// Service pages from content/services.tsx. Only the listed slugs exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ service: s.path.slice(1) }));
}

type Props = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Props) {
  const s = servicesByPath.get(`/${(await params).service}`);
  if (!s) return {};
  return buildMetadata({ title: s.title, description: s.description, path: s.path });
}

export default async function Page({ params }: Props) {
  const s = servicesByPath.get(`/${(await params).service}`);
  if (!s) notFound();
  return <ServicePage s={s} />;
}
