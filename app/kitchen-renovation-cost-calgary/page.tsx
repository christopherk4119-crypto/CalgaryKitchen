import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import Button from "@/components/Button";
import ContentLayout from "@/components/ContentLayout";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";
import { photos } from "@/lib/images";
import type { Faq } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const path = "/kitchen-renovation-cost-calgary/";

export const metadata = buildMetadata({
  title: "Kitchen Renovation Cost Calgary | 2026 Cost Guide",
  description:
    "How much does a kitchen renovation cost in Calgary? What drives the price, three budget tiers, ways to save and timelines. Get an exact, written quote.",
  path,
});

// CONFIRM WITH CLIENT: real Calgary price ranges for each tier. Do NOT publish invented numbers.
const tiers = [
  {
    name: "Refresh",
    range: "$XX,000 – $XX,000", // CONFIRM WITH CLIENT: real Calgary price ranges
    summary: "Keep the layout and cabinet boxes. Update the surfaces you see.",
    items: ["Cabinet painting or refacing", "New hardware", "New backsplash", "Lighting upgrades", "Minor repairs and paint"],
  },
  {
    name: "Mid-range remodel",
    range: "$XX,000 – $XX,000", // CONFIRM WITH CLIENT: real Calgary price ranges
    summary: "New cabinets and countertops in the same layout.",
    items: ["New cabinets (IKEA or semi-custom)", "Quartz or granite countertops", "New sink, faucet and backsplash", "Lighting updates", "Plumbing and electrical stay largely in place"],
    featured: true,
  },
  {
    name: "Full custom renovation",
    range: "$XX,000 – $XX,000", // CONFIRM WITH CLIENT: real Calgary price ranges
    summary: "Change the layout and build exactly what you want.",
    items: ["Layout changes, possibly walls", "Custom cabinetry", "Premium countertops and finishes", "Relocated plumbing, gas and electrical", "New flooring and full lighting plan"],
  },
];

const toc = [
  { href: "#price-tiers", label: "Kitchen renovation price tiers" },
  { href: "#what-drives-cost", label: "What drives the cost" },
  { href: "#ways-to-save", label: "Ways to save" },
  { href: "#timeline", label: "Typical timeline" },
  { href: "#cost-faq", label: "Cost FAQ" },
  { href: "#exact-quote", label: "Get an exact quote" },
];

const faqs: Faq[] = [
  {
    q: "How much does a kitchen renovation cost in Calgary?",
    a: "It depends on the size of the kitchen, whether the layout changes, and the cabinets, countertops and appliances you choose. A refresh costs far less than a full custom renovation. The fastest way to an accurate number is an in-home visit and a written, itemized quote.",
  },
  {
    q: "What is the most expensive part of a kitchen renovation?",
    a: "Cabinets are usually the largest single cost, followed by countertops and labour. Moving plumbing, gas or electrical, or removing walls, can also add significantly.",
  },
  {
    q: "Is a kitchen renovation worth it when selling a home?",
    a: "Kitchens are one of the rooms buyers care most about. A well-planned, neutral update can help a home show better. If you're renovating mainly to sell, a refresh or mid-range remodel is usually the smarter spend than a full custom kitchen.",
  },
  {
    q: "Should I set aside a contingency budget?",
    a: "Yes. Older homes in particular can hide surprises behind walls and under floors. Setting aside a contingency of 10 to 15 percent of your budget means an unexpected repair won't derail the project.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. We visit, look at your kitchen, talk through what you want, and then give you a written quote. There's no obligation.",
  },
  {
    q: "Does the quote include permits?",
    a: "We'll confirm what permits your project needs during the quote stage and tell you how they're handled, so they're accounted for in your budget and schedule.",
  },
];

export default function CostGuidePage() {
  return (
    <>
      {/* Lighter hero: the H1 and TOC are the point of this page */}
      <section className="border-b border-line bg-sand">
        <div className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs items={[{ name: "Kitchen Renovation Costs", path }]} />
            <p className="eyebrow mt-8">Kitchen renovation costs in Calgary</p>
            <h1 className="mt-4 text-[clamp(2.1rem,1.4rem+2.6vw,3.4rem)] leading-[1.08] text-charcoal">
              How Much Does a Kitchen Renovation Cost in Calgary?
            </h1>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
              An honest guide to what drives the cost of a kitchen renovation in Calgary, three realistic budget tiers, smart ways to
              save, and how long it all takes.
            </p>
            <nav aria-label="Table of contents" className="mt-8 rounded-[3px] border border-line bg-white p-6">
              <p className="eyebrow">In this guide</p>
              <ol className="mt-4 grid gap-x-8 gap-y-2.5 text-[0.95rem] sm:grid-cols-2">
                {toc.map((t, i) => (
                  <li key={t.href} className="flex gap-3">
                    <span className="font-heading text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    <Link href={t.href} className="text-ink underline-offset-4 hover:text-gold-deep hover:underline">
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[3px] lg:block">
            <Image src={photos.shelves.src} alt={photos.shelves.alt} fill priority sizes="(min-width: 1024px) 40vw, 0px" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section id="price-tiers" aria-labelledby="price-tiers-heading" className="bg-white py-20">
        <div className="container-site">
          <p className="eyebrow">Price tiers</p>
          <h2 id="price-tiers-heading" className="mt-3 text-[clamp(1.85rem,1.3rem+1.9vw,2.6rem)] leading-tight text-charcoal">
            Three levels of kitchen renovation
          </h2>
          <span className="rule-gold mt-5" aria-hidden />
          <p className="mt-5 max-w-3xl text-stone">
            These ranges are a starting point for planning, not a quote. Your kitchen&apos;s size, condition and the finishes you choose
            will move the number. That&apos;s why we always quote in writing after a visit.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {tiers.map((t) => (
              <article
                key={t.name}
                className={`relative flex flex-col rounded-[3px] border p-8 ${t.featured ? "on-dark border-charcoal bg-charcoal text-white" : "border-line bg-cream"}`}
              >
                {t.featured ? (
                  <span className="absolute -top-3 left-8 rounded-[2px] bg-gold px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-charcoal">
                    Same layout, all new
                  </span>
                ) : null}
                <h3 className={`text-2xl ${t.featured ? "text-white" : "text-charcoal"}`}>{t.name}</h3>
                <p className={`mt-2 text-sm ${t.featured ? "text-white/75" : "text-stone"}`}>{t.summary}</p>
                <p className={`mt-6 font-heading text-3xl font-semibold ${t.featured ? "text-gold" : "text-gold-deep"}`}>{t.range}</p>
                <p className={`mt-1 text-xs ${t.featured ? "text-white/60" : "text-stone"}`}>Typical range, before taxes. Confirmed by written quote.</p>
                <ul className="mt-6 space-y-2.5 text-[0.95rem]">
                  {t.items.map((i) => (
                    <li key={i} className="flex gap-3">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
                      <span className={t.featured ? "text-white/90" : "text-ink"}>{i}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContentLayout asideLinks={toc}>
        <h2 id="what-drives-cost" className="!mt-0">
          What drives the cost of a kitchen renovation
        </h2>
        <p>Two kitchens of the same size can cost very different amounts. These are the factors that make the biggest difference.</p>

        <h3>1. Size of the kitchen</h3>
        <p>
          More linear feet of wall means more cabinets, more countertop and more backsplash. An island adds cabinets and counter on its
          own. Size is a starting point, but it&apos;s rarely the biggest variable.
        </p>
        <h3>2. Layout changes</h3>
        <p>
          Keeping your sink, range and fridge where they are is the single biggest way to control cost. Moving them, or removing a wall,
          adds plumbing, electrical, possibly structural work, drywall and flooring repairs, and time.
        </p>
        <h3>3. Cabinets</h3>
        <p>
          Usually the largest line in the budget. IKEA, semi-custom and custom cabinets sit at very different price points. Read{" "}
          <Link href="/cabinets/">our guide to cabinet options</Link> to see how they compare.
        </p>
        <h3>4. Countertops</h3>
        <p>
          Laminate, quartz, granite and porcelain differ in cost per square foot, and fabrication details (thickness, edge profile,
          waterfall ends, cut-outs) add up. Compare them on our <Link href="/countertops-backsplashes/">countertops and backsplashes</Link>{" "}
          page.
        </p>
        <h3>5. Appliances</h3>
        <p>
          Appliances can range from modest to more than the rest of the kitchen combined. Built-in and panel-ready appliances also need
          specific cabinetry. Choose them early, because cabinet sizes depend on them.
        </p>
        <h3>6. Plumbing and electrical moves</h3>
        <p>
          New circuits for induction cooktops, island outlets, under-cabinet lighting, a pot filler or a relocated sink all add labour
          and materials. Older homes may also need updates to bring wiring or venting up to current requirements.
        </p>
        <h3>7. Permits</h3>
        <p>
          Some kitchen work needs permits, especially plumbing, electrical, gas and structural changes. We&apos;ll confirm what permits
          your project needs and include them in your quote and schedule.
        </p>
        <h3>8. Flooring</h3>
        <p>
          If cabinets move or the old floor runs under them, flooring may need replacing too, and often that means continuing into
          adjoining rooms so the main floor matches.
        </p>

        <h2 id="ways-to-save">Ways to save on your kitchen renovation</h2>
        <ul>
          <li>
            <strong>Keep the layout.</strong> Leaving plumbing and appliances in place saves more than any other decision.
          </li>
          <li>
            <strong>Mix cabinet tiers.</strong> IKEA or semi-custom boxes with upgraded doors, or semi-custom with a custom island.
          </li>
          <li>
            <strong>Spend on what you touch.</strong> Good drawers, hinges and a great faucet matter more day to day than a fancy range
            hood.
          </li>
          <li>
            <strong>Use quartz remnants</strong> for small islands, bathroom vanities or a coffee bar.
          </li>
          <li>
            <strong>Make decisions early.</strong> Changes after ordering are the most expensive thing in any renovation.
          </li>
          <li>
            <strong>Refresh instead of replace</strong> if your cabinet boxes are solid. See our{" "}
            <Link href="/kitchen-renovations/#renovation-types">refresh vs remodel overview</Link>.
          </li>
        </ul>

        <h2 id="timeline">Typical kitchen renovation timeline</h2>
        {/* CONFIRM WITH CLIENT: typical durations for their projects */}
        <p>Every project is different, but most kitchen renovations follow this rhythm:</p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">What happens</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Consultation &amp; design</td>
                <td>Visit, measurements, layout and material choices, written quote.</td>
              </tr>
              <tr>
                <td>Ordering &amp; lead time</td>
                <td>Cabinets and materials are ordered. Your kitchen stays usable while you wait.</td>
              </tr>
              <tr>
                <td>Demolition &amp; rough-ins</td>
                <td>Old kitchen removed; plumbing and electrical roughed in; inspections if required.</td>
              </tr>
              <tr>
                <td>Cabinets &amp; countertops</td>
                <td>Cabinets installed, counters templated, fabricated and installed.</td>
              </tr>
              <tr>
                <td>Finishing</td>
                <td>Backsplash, lighting, fixtures, appliances, paint and touch-ups.</td>
              </tr>
              <tr>
                <td>Final walkthrough</td>
                <td>We go through every detail together and fix anything that isn&apos;t right.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A refresh can take a week or two on site. A full renovation takes several weeks of on-site work, plus the lead time for
          cabinets and counters before we start. For a step-by-step plan, see our{" "}
          <Link href="/resources/kitchen-renovation-planning-checklist/">kitchen renovation planning checklist</Link>.
        </p>

        <h2 id="exact-quote">Get an exact quote for your kitchen</h2>
        <p>
          Online ranges can only take you so far. The real number depends on your kitchen, your home and your choices. We&apos;ll visit,
          measure, listen, and give you a clear, itemized quote, so you can make a confident decision.
        </p>
        <div className="not-prose !mt-8">
          <Button href="/contact/">Get my exact quote</Button>
        </div>
      </ContentLayout>

      <FaqSection faqs={faqs} id="cost-faq" eyebrow="Cost FAQ" title="Kitchen renovation cost questions." className="bg-sand" />
      <CtaBand title="Want a real number for your kitchen?" text="Book a free visit. We'll measure, talk through options at different budgets, and give you a written, itemized quote." />
      <RelatedLinks
        links={[
          { href: "/kitchen-renovations/", title: "Kitchen renovations", text: "What's included in a full kitchen remodel." },
          { href: "/cabinets/", title: "Cabinets", text: "Custom, semi-custom and IKEA: the biggest cost decision." },
          { href: "/countertops-backsplashes/", title: "Countertops", text: "Quartz, granite, porcelain and laminate compared." },
          { href: "/resources/kitchen-renovation-planning-checklist/", title: "Planning checklist", text: "Timeline, budget and what to expect, step by step." },
        ]}
      />
    </>
  );
}
