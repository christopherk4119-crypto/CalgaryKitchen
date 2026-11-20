import Link from "next/link";
import { MapPin } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import RelatedLinks from "@/components/RelatedLinks";
import { buildMetadata } from "@/lib/seo";

const path = "/service-areas/";

export const metadata = buildMetadata({
  title: "Kitchen Renovations Calgary, Airdrie, Cochrane & Okotoks",
  description:
    "Kitchen renovations across Calgary (NW, NE, SW, SE), Airdrie, Cochrane, Chestermere and Okotoks. See where we work and request your free estimate.",
  path,
});

const quadrants = [
  {
    id: "calgary-nw",
    name: "Calgary NW",
    text: "Our home turf. Northwest Calgary has everything from 1970s bungalows and split-levels in established neighbourhoods to newer two-storeys on the city's edge. Many of these kitchens have solid bones but closed-in layouts, oak cabinets and limited lighting: great candidates for opening up or a cabinet-and-counter remodel.",
  },
  {
    id: "calgary-ne",
    name: "Calgary NE",
    text: "Northeast Calgary has a mix of established neighbourhoods and fast-growing newer communities. Whatever the age of the home, the goal is the same: a kitchen that works hard every day, with more storage, more usable counter space and durable surfaces. We plan it around how your household actually cooks and gathers.",
  },
  {
    id: "calgary-sw",
    name: "Calgary SW",
    text: "From inner-city character homes near the core to larger suburban homes further out, southwest Calgary kitchens range widely. In older homes we plan carefully around what's behind the walls; in newer ones, it's often about replacing builder-grade finishes with something that feels truly yours.",
  },
  {
    id: "calgary-se",
    name: "Calgary SE",
    text: "Southeast Calgary includes lake communities and newer suburbs alongside older established areas. In many newer SE homes, builder-grade cabinets, laminate counters and basic lighting are ready for an upgrade, often without changing the layout at all.",
  },
];

// SURROUNDING TOWNS: CONFIRM WITH CLIENT
const towns = [
  {
    id: "airdrie",
    name: "Airdrie",
    text: "Just north of Calgary on the QEII, Airdrie has grown quickly, which means lots of newer homes with builder-grade kitchens. Common projects are upgrading to quartz countertops, adding an island or pantry, replacing basic cabinets with something more durable, and improving lighting.",
  },
  {
    id: "cochrane",
    name: "Cochrane",
    text: "West of Calgary on the way to the mountains, Cochrane homes often lean toward warm, natural materials: wood tones, stone looks and big windows. We help homeowners bring that feel into kitchens that are also practical for busy family life.",
  },
  {
    id: "chestermere",
    name: "Chestermere",
    text: "East of Calgary around the lake, Chestermere homes range from older lakefront properties to newer subdivisions. Kitchens here are often the heart of entertaining, so islands with seating, generous storage and good lighting tend to top the list.",
  },
  {
    id: "okotoks",
    name: "Okotoks",
    text: "South of Calgary, Okotoks has a mix of character homes near the historic downtown and newer family neighbourhoods. Whether it's updating an older kitchen with care or upgrading a newer one, we bring the same planning and finish quality as we do in the city.",
  },
];

function AreaCard({ id, name, text, level = "h3" }: { id: string; name: string; text: string; level?: "h2" | "h3" }) {
  const H = level;
  return (
    <article id={id} className="rounded-[3px] border border-line bg-white p-7" data-reveal>
      <div className="flex items-center gap-3">
        <MapPin aria-hidden className="h-5 w-5 text-gold" strokeWidth={1.5} />
        <H className="text-2xl text-charcoal">{name}</H>
      </div>
      <p className="mt-4 leading-relaxed text-stone">{text}</p>
    </article>
  );
}

export default function ServiceAreasPage() {
  return (
    <>
      <section className="border-b border-line bg-sand">
        <div className="container-site py-14 md:py-20">
          <Breadcrumbs items={[{ name: "Service Areas", path }]} />
          <p className="eyebrow mt-8">Service areas</p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.1rem,1.4rem+2.6vw,3.4rem)] leading-[1.08] text-charcoal">
            Kitchen Renovations Across Calgary &amp; Area
          </h1>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            We renovate kitchens throughout Calgary and in the surrounding communities of Airdrie, Cochrane, Chestermere and Okotoks.
            Same team, same process and the same attention to detail, wherever you live.
          </p>
          <nav aria-label="Jump to area" className="mt-8 flex flex-wrap gap-2">
            {[{ id: "calgary", name: "Calgary" }, ...towns].map((a) => (
              <Link key={a.id} href={`#${a.id}`} className="rounded-[3px] border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:border-gold">
                {a.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section aria-labelledby="calgary" className="bg-cream py-20">
        <div className="container-site">
          <p className="eyebrow">The city</p>
          <h2 id="calgary" className="mt-3 text-[clamp(1.85rem,1.3rem+1.9vw,2.6rem)] text-charcoal">
            Kitchen renovations in Calgary
          </h2>
          <span className="rule-gold mt-5" aria-hidden />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone">
            Calgary&apos;s housing stock is wonderfully varied, and every era of home has its own kitchen challenges. Here&apos;s what we
            see across the city&apos;s four quadrants.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {quadrants.map((q) => (
              <AreaCard key={q.id} {...q} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="towns-heading" className="bg-white py-20">
        <div className="container-site">
          <p className="eyebrow">Surrounding communities</p>
          <h2 id="towns-heading" className="mt-3 text-[clamp(1.85rem,1.3rem+1.9vw,2.6rem)] text-charcoal">
            Beyond the city limits
          </h2>
          <span className="rule-gold mt-5" aria-hidden />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {towns.map((t) => (
              <AreaCard key={t.id} {...t} />
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-stone">
            Just outside these areas? <Link href="/contact/" className="text-gold-deep underline underline-offset-4">Get in touch</Link>.
            We&apos;ll tell you straight away whether we can help.
          </p>
        </div>
      </section>

      <CtaBand title="Wherever you are in the Calgary area, let's talk kitchens." />
      <RelatedLinks
        links={[
          { href: "/kitchen-renovations/", title: "Kitchen renovations", text: "Full kitchen remodels, planned and managed end to end." },
          { href: "/cabinets/", title: "Cabinets", text: "Custom, semi-custom and IKEA cabinet installation." },
          { href: "/countertops-backsplashes/", title: "Countertops & backsplashes", text: "Quartz, granite, porcelain, laminate and tile." },
          { href: "/kitchen-renovation-cost-calgary/", title: "Cost guide", text: "What a kitchen renovation costs and why." },
        ]}
      />
    </>
  );
}
