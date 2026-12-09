import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import FaqSection from "@/components/FaqSection";
import QuoteSection from "@/components/QuoteSection";
import { photos } from "@/lib/images";
import type { Faq } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import PageSchema from "@/components/PageSchema";
import QuickAnswer from "@/components/QuickAnswer";
import { route } from "@/lib/routes";

const path = "/kitchen-renovation-cost-calgary";
const { tiers } = site.pricing;
const hasPrices = !!(tiers.budget && tiers.midRange && tiers.highEnd);

// The "Price Guide" title is only honest once the owner has confirmed real numbers (see NEEDS-CONFIRMATION.md).
export const metadata = buildMetadata({
  title: hasPrices ? "Kitchen Renovation Cost Calgary | 2027 Price Guide" : "Kitchen Renovation Cost Calgary | What Drives Price",
  description:
    "Kitchen renovation cost in Calgary: budget, mid-range and high-end tiers, what drives the price and how to save. Free estimates: (825) 454-7888.",
  path,
});

const tierCards = [
  {
    name: "Budget refresh",
    price: tiers.budget,
    summary: "Keep the layout and cabinet boxes; update what you see.",
    items: ["Cabinet painting or refacing", "New hardware and faucet", "Laminate or entry-level quartz counters", "New backsplash", "Lighting updates"],
  },
  {
    name: "Mid-range remodel",
    price: tiers.midRange,
    summary: "All-new cabinets and counters in the same layout.",
    items: ["New semi-custom or IKEA cabinets", "Quartz or granite countertops", "New sink, faucet and backsplash", "Under-cabinet and pot lighting", "Plumbing stays largely where it is"],
  },
  {
    name: "High-end renovation",
    price: tiers.highEnd,
    summary: "Change the layout and build exactly what you want.",
    items: ["Layout changes, possibly removing a wall", "Custom cabinetry and an island", "Premium counters and finishes", "Relocated plumbing, gas and electrical", "New flooring and a full lighting plan"],
  },
];

const example = site.projects.find((p) => p.cost);

// Answer-first block. Numbers appear only once the owner confirms all three tiers in lib/site.ts.
const answer = {
  q: "How much does a kitchen renovation cost in Calgary?",
  a: hasPrices
    ? `A kitchen renovation in Calgary typically costs ${tiers.budget} for a budget refresh, ${tiers.midRange} for a mid-range remodel with new cabinets and counters in the same layout, and ${tiers.highEnd} for a high-end renovation that changes the layout. Cabinets are usually the biggest single cost; moving plumbing or removing walls adds the most.`
    : "The cost of a kitchen renovation in Calgary depends mainly on scope. A refresh that keeps the layout and cabinet boxes costs least, all-new cabinets and counters in the same layout sit in the middle, and changing the layout, moving plumbing or removing walls costs most. Cabinets are usually the largest single expense. A written estimate after a site visit gives the real number.",
};

const faqs: Faq[] = [
  {
    q: "What is the most expensive part of a kitchen renovation?",
    a: "Cabinets are usually the largest single cost, followed by countertops and labour. Moving plumbing, gas or electrical, or removing a wall, can add significantly.",
  },
  {
    q: "Should I set aside a contingency budget?",
    a: "Yes. Older homes especially can hide problems behind walls and under floors. Many homeowners set aside 10 to 15 percent of the budget so a surprise repair doesn't derail the project.",
  },
  {
    q: "Is it cheaper to keep the same layout?",
    a: "Yes. Keeping the sink, range and dishwasher where they are avoids moving plumbing, gas and wiring, which is one of the biggest ways to control cost.",
  },
  {
    q: "Are IKEA cabinets really cheaper?",
    a: "The cabinets usually are, though assembly and installation take longer than pre-assembled cabinets. Our custom vs IKEA guide goes through the trade-offs.",
  },
  {
    q: "Is the estimate free?",
    a: "Yes. We visit, measure, talk through what you want, and then give you a written estimate. There's no obligation.",
  },
];

export default function CostPage() {
  return (
    <>
      <PageHero
        eyebrow="Kitchen renovation cost guide"
        title="How Much Does a Kitchen Renovation Cost in Calgary?"
        intro={
          <p>
            Kitchen renovation cost in Calgary depends far more on what you change than on the size of the room. This
            guide explains the three broad budget levels, what pushes a project up or down, and how to get a number
            you can rely on. For the full picture of what we do, see{" "}
            <Link href="/kitchen-remodeling">kitchen renovations in Calgary</Link>.
          </p>
        }
        photo={photos.dated}
        crumbs={[
          { name: "Kitchen Remodeling", path: "/kitchen-remodeling" },
          { name: "Kitchen Renovation Cost", path },
        ]}
      />
      <QuickAnswer q={answer.q} a={answer.a} updated={route(path).lastmod} />

      <section aria-labelledby="tiers-heading" className="bg-white py-20 md:py-24">
        <div className="container-site">
          <p className="eyebrow">Budget levels</p>
          <h2 id="tiers-heading" className="mt-3 text-[clamp(1.85rem,1.3rem+1.9vw,2.6rem)] leading-tight text-charcoal">
            Budget, mid-range and high-end kitchen renovations
          </h2>
          <span className="rule-gold mt-5" aria-hidden />
          <p className="mt-5 max-w-3xl text-stone">
            {hasPrices
              ? "These ranges are a starting point for planning, not a quote. Your kitchen's size, condition and finishes will move the number, which is why we always quote in writing after a visit."
              : "What separates these levels is scope: how much is replaced, and whether anything moves. Your written estimate puts a real number on your kitchen."}
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {tierCards.map((t) => (
              <article key={t.name} className="flex flex-col rounded-[3px] border border-line bg-cream p-8">
                <h3 className="text-2xl text-charcoal">{t.name}</h3>
                <p className="mt-2 text-sm text-stone">{t.summary}</p>
                {t.price ? (
                  <>
                    <p className="mt-6 font-heading text-3xl font-semibold text-gold-deep">{t.price}</p>
                    <p className="mt-1 text-xs text-stone">Typical range before tax. Confirmed by written estimate.</p>
                  </>
                ) : null}
                <ul className="mt-6 space-y-2.5 text-[0.95rem]">
                  {t.items.map((i) => (
                    <li key={i} className="flex gap-3 text-ink">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={2} />
                      {i}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="drivers-heading" className="py-20 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="prose-site">
            <h2 id="drivers-heading" className="!mt-0">
              What drives the cost of a kitchen renovation
            </h2>
            <ul>
              <li>
                <strong>Cabinets.</strong> Usually the biggest line. Custom costs more than semi-custom, which costs
                more than IKEA. Drawers, pull-outs and organisers add up. See{" "}
                <Link href="/kitchen-cabinets-calgary">kitchen cabinets</Link>.
              </li>
              <li>
                <strong>Countertops.</strong> Material, square footage, seams, edges and cut-outs. See{" "}
                <Link href="/kitchen-countertops-calgary">countertop options</Link>.
              </li>
              <li>
                <strong>Layout changes.</strong> Moving the sink, range or dishwasher means moving plumbing, gas and
                wiring, with permits and inspections.
              </li>
              <li>
                <strong>Walls.</strong> Opening a kitchen to the living room can mean an engineered beam and a
                building permit.
              </li>
              <li>
                <strong>Surprises behind the walls.</strong> Old wiring, water damage or asbestos in older homes.
              </li>
              <li>
                <strong>Extras.</strong> An <Link href="/kitchen-islands-calgary">island</Link>, new flooring,
                lighting and a full-height <Link href="/kitchen-backsplash-calgary">backsplash</Link>.
              </li>
            </ul>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-sand">
              <Image src={photos.shaker.src} alt={photos.shaker.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-stone">Example photo for illustration.</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="save-heading" className="bg-sand py-20 md:py-24">
        <div className="container-site prose-site max-w-3xl">
          <h2 id="save-heading" className="!mt-0">
            Ways to lower the cost
          </h2>
          <ol>
            <li>
              <strong>Keep the layout.</strong> Leaving plumbing and gas where they are is the single biggest saving.
            </li>
            <li>
              <strong>Reface or paint sound cabinets</strong> instead of replacing them.
            </li>
            <li>
              <strong>Consider IKEA boxes with upgraded doors.</strong> Read{" "}
              <Link href="/custom-vs-ikea-cabinets-calgary">custom vs IKEA cabinets</Link> first.
            </li>
            <li>
              <strong>Spend on what you touch.</strong> Counters, drawers and the faucet get used daily; spend there
              and save on things you don&apos;t.
            </li>
            <li>
              <strong>Decide before demolition.</strong> Changes mid-project cost the most. Finalise finishes and
              order long-lead items first.
            </li>
            <li>
              <strong>Keep a contingency.</strong> It doesn&apos;t lower the cost, but it stops a surprise becoming a
              crisis.
            </li>
          </ol>
        </div>
      </section>

      {example ? (
        <section aria-labelledby="example-heading" className="bg-white py-20 md:py-24">
          <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-sand">
              <Image src={example.after.src} alt={example.after.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <p className="eyebrow">Real project</p>
              <h2 id="example-heading" className="mt-3 text-3xl text-charcoal">
                {example.title}, {example.community}
              </h2>
              <p className="mt-4 font-heading text-2xl font-semibold text-gold-deep">{example.cost}</p>
              <p className="mt-4 text-stone">{example.summary}</p>
            </div>
          </div>
        </section>
      ) : null}

      <FaqSection faqs={faqs} eyebrow="FAQ" title="Kitchen budget questions" />
      <QuoteSection
        title="Get a real number for your kitchen"
        text="A guide can only go so far. We'll visit, measure and give you a written, itemised estimate based on your kitchen and your choices."
      />
      <PageSchema path={path} name="How Much Does a Kitchen Renovation Cost in Calgary?" description={metadata.description as string} answer={answer} />
    </>
  );
}
