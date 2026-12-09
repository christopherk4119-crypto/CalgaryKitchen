import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { photos, type Photo } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import PageSchema from "@/components/PageSchema";

const path = "/projects";

export const metadata = buildMetadata({
  title: "Kitchen Renovation Projects & Ideas | Calgary",
  description:
    "Kitchen renovation projects and ideas for Calgary homes: cabinet, countertop, island and backsplash styles to plan your remodel. Call (825) 454-7888.",
  path,
});

// Stock inspiration photos, labelled as such. Real projects come from site.projects and are shown first.
const ideas: { photo: Photo; title: string; href: string; link: string }[] = [
  { photo: photos.hero, title: "White kitchen with a waterfall island", href: "/kitchen-islands-calgary", link: "Kitchen islands" },
  { photo: photos.shaker, title: "Shaker cabinets with a contrasting island", href: "/kitchen-cabinets-calgary", link: "Kitchen cabinets" },
  { photo: photos.farmhouse, title: "Two-tone farmhouse kitchen", href: "/custom-vs-ikea-cabinets-calgary", link: "Custom vs IKEA cabinets" },
  { photo: photos.quartz, title: "White quartz with warm brass", href: "/kitchen-countertops-calgary", link: "Kitchen countertops" },
  { photo: photos.subway, title: "Subway tile with open shelving", href: "/kitchen-backsplash-calgary", link: "Kitchen backsplashes" },
  { photo: photos.cabinets, title: "Wood and black built-ins", href: "/kitchen-cabinets-calgary", link: "Kitchen cabinets" },
];

export default function ProjectsPage() {
  const real = site.projects;
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Kitchen Renovation Projects & Ideas"
        intro={
          <p>
            Kitchen renovation projects and ideas to help you plan yours.{" "}
            {real.length
              ? "Below are kitchens we've renovated around Calgary, followed by style ideas."
              : "We're adding photos of our own completed Calgary projects. Until then, the styles below are inspiration photos, not our work."}{" "}
            See everything we do on the <Link href="/kitchen-remodeling">kitchen remodeling</Link> page.
          </p>
        }
        crumbs={[{ name: "Projects", path }]}
      />

      {real.length ? (
        <section aria-labelledby="real-heading" className="py-20 md:py-24">
          <div className="container-site">
            <h2 id="real-heading" className="text-3xl text-charcoal">
              Recent Calgary kitchens
            </h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-2">
              {real.map((p) => (
                <li key={p.slug} className="overflow-hidden rounded-[3px] border border-line bg-white">
                  <div className={`grid ${p.before ? "grid-cols-2" : ""}`}>
                    {p.before ? (
                      <div className="relative aspect-[4/3]">
                        <Image src={p.before.src} alt={p.before.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                        <span className="absolute left-2 top-2 bg-charcoal/85 px-2 py-1 text-xs uppercase tracking-widest text-white">Before</span>
                      </div>
                    ) : null}
                    <div className="relative aspect-[4/3]">
                      <Image src={p.after.src} alt={p.after.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                      {p.before ? <span className="absolute left-2 top-2 bg-white/90 px-2 py-1 text-xs uppercase tracking-widest text-charcoal">After</span> : null}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl text-charcoal">
                      {p.title}, {p.community}
                    </h3>
                    <p className="mt-2 text-stone">{p.summary}</p>
                    {p.cost ? <p className="mt-2 font-semibold text-gold-deep">{p.cost}</p> : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="ideas-heading" className="bg-white py-20 md:py-24">
        <div className="container-site">
          <h2 id="ideas-heading" className="text-3xl text-charcoal">
            Kitchen style ideas
          </h2>
          <p className="mt-3 text-stone">Inspiration photos (stock images), not our projects. Each links to the service it shows.</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ideas.map((i) => (
              <li key={i.title}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-sand">
                    <Image src={i.photo.src} alt={i.photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3">
                    <span className="block font-heading text-lg font-medium text-charcoal">{i.title}</span>
                    <Link href={i.href} className="text-sm text-gold-deep underline underline-offset-4">
                      {i.link} in Calgary
                    </Link>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteSection title="Have a kitchen in mind?" text="Send us photos of your kitchen and a few ideas you like. We'll come and see the space and give you a written estimate." />
      <PageSchema path={path} name="Kitchen Renovation Projects & Ideas" description={metadata.description as string} />
    </>
  );
}
