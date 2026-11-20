import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import { articles } from "@/lib/articles";
import { photos } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

const path = "/resources/";

export const metadata = buildMetadata({
  title: "Kitchen Renovation Guides & Resources | Calgary",
  description:
    "Practical kitchen renovation guides for Calgary homeowners: countertops, cabinets, costs and a planning checklist. Read up, then request a free estimate.",
  path,
});

export default function ResourcesPage() {
  return (
    <>
      <section className="border-b border-line bg-sand">
        <div className="container-site py-14 md:py-20">
          <Breadcrumbs items={[{ name: "Resources", path }]} />
          <p className="eyebrow mt-8">Guides &amp; checklists</p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.1rem,1.4rem+2.6vw,3.4rem)] leading-[1.08] text-charcoal">Kitchen Renovation Resources</h1>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Straight answers to the questions we hear most, written to help you plan a kitchen renovation with confidence, whether you
            hire us or not.
          </p>
        </div>
      </section>

      <section aria-label="Articles" className="bg-cream py-16 md:py-20">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              ...articles,
              {
                path: "/kitchen-renovation-cost-calgary/",
                title: "How Much Does a Kitchen Renovation Cost in Calgary?",
                excerpt: "What drives the cost, three budget tiers, ways to save and typical timelines.",
                photo: photos.shelves,
                readMinutes: 8,
              },
            ].map((a) => (
              <li key={a.path}>
                <Link href={a.path} className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-line bg-white transition-shadow hover:shadow-[0_14px_40px_rgba(30,30,30,0.08)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={a.photo.src} alt={a.photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs uppercase tracking-[0.16em] text-stone">{a.readMinutes} min read</p>
                    <h2 className="mt-2 text-xl leading-snug text-charcoal group-hover:text-gold-deep">{a.title}</h2>
                    <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-stone">{a.excerpt}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-gold-deep">
                      Read the guide <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
