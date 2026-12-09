import Link from "next/link";
import { MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import PageSchema from "@/components/PageSchema";

const path = "/service-areas";

export const metadata = buildMetadata({
  title: "Kitchen Renovation Service Areas | Calgary & Area",
  description:
    "Kitchen renovation service areas: Calgary (all four quadrants), Airdrie, Cochrane, Chestermere and Okotoks. Free in-home estimates. Call (825) 454-7888.",
  path,
});

// One page for all areas, on purpose: no thin "kitchen renovations in <community>" doorway pages.
const areas: { name: string; text: string }[] = [
  {
    name: "Calgary",
    text: "All four quadrants, from century-old inner-city homes to 1960s–80s bungalows and splits in established communities, and newer suburbs on the city's edges.",
  },
  { name: "Airdrie", text: "North of Calgary along the QE2. Mostly newer homes where a kitchen refresh or island addition is a common project." },
  { name: "Cochrane", text: "West of Calgary on Highway 1A, with a mix of older town-centre homes and newer hillside communities." },
  { name: "Chestermere", text: "East of Calgary, around the lake. Many homes are 2000s-built and ready for their first kitchen update." },
  { name: "Okotoks", text: "South of Calgary. Established neighbourhoods and newer developments alike." },
];

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title="Kitchen Renovations in Calgary & Nearby Communities"
        intro={
          <p>
            Kitchen renovations in Calgary and the surrounding communities of {site.serviceAreas.slice(1, -1).join(", ")} and{" "}
            {site.serviceAreas.at(-1)}. See our <Link href="/kitchen-remodeling">kitchen remodeling services</Link>, or call to
            check whether we cover your street.
          </p>
        }
        crumbs={[{ name: "Service Areas", path }]}
      />
      <section aria-labelledby="areas-heading" className="bg-white py-20 md:py-24">
        <div className="container-site">
          <h2 id="areas-heading" className="text-3xl text-charcoal">
            Where we work
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <li key={a.name} className="rounded-[3px] border border-line bg-cream p-7">
                <h3 className="flex items-center gap-2 text-xl text-charcoal">
                  <MapPin aria-hidden className="h-5 w-5 text-gold-deep" strokeWidth={1.75} /> {a.name}
                </h3>
                <p className="mt-3 leading-relaxed text-stone">{a.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-stone">
            Outside these areas? Call us anyway. Depending on the project, we may still be able to help.
          </p>
        </div>
      </section>
      <QuoteSection title="Check if we cover your area" text="Tell us your community and a little about the project, and we'll let you know and arrange a visit." />
      <PageSchema path={path} name="Kitchen Renovations in Calgary & Nearby Communities" description={metadata.description as string} />
    </>
  );
}
