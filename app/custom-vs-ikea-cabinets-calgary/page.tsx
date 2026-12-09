import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection from "@/components/FaqSection";
import QuoteSection from "@/components/QuoteSection";
import { photos } from "@/lib/images";
import type { Faq } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import PageSchema from "@/components/PageSchema";
import QuickAnswer from "@/components/QuickAnswer";
import { route } from "@/lib/routes";

const answer = {
  q: "Are IKEA or custom kitchen cabinets better?",
  a: "IKEA cabinets cost the least and suit simple, rectangular kitchens and modern flat-panel styles, especially with third-party doors. Custom cabinets cost the most but fit any space exactly in any finish, which matters in older homes with uneven walls or if you plan to stay long-term. Semi-custom cabinets sit in between and suit most family kitchens.",
};
const path = "/custom-vs-ikea-cabinets-calgary";

export const metadata = buildMetadata({
  title: "Custom vs IKEA Cabinets | Which Is Right for You?",
  description:
    "Custom vs IKEA cabinets for a Calgary kitchen: cost, sizing, durability and lead times compared, plus the semi-custom middle ground. Call (825) 454-7888.",
  path,
});

const rows: [string, string, string, string][] = [
  ["Sizing", "Fixed widths; gaps filled with fillers", "Set sizes with many modifications", "Built to the millimetre"],
  ["Box material", "Particleboard", "Varies by line; plywood often available", "Your choice, often plywood"],
  ["Styles & finishes", "IKEA range, or third-party doors", "Wide catalogue of doors and finishes", "Anything you can draw"],
  ["Lead time", "Usually shortest (stock items)", "Built after you order", "Usually longest"],
  ["Assembly", "Flat-pack; assembled on site", "Arrives assembled", "Arrives assembled"],
  ["Cost", "Lowest", "Middle", "Highest"],
];

const faqs: Faq[] = [
  {
    q: "Are IKEA kitchen cabinets good quality?",
    a: "For the price, yes. The hinges and drawer runners are solid and the boxes hold up well in normal use. Their weak point is particleboard near water, so a slow leak under a sink does more damage than it would to plywood.",
  },
  {
    q: "Can you put custom doors on IKEA cabinets?",
    a: "Yes. Several companies make doors, drawer fronts and panels sized for IKEA boxes. It's a popular way to get a custom look at a lower cost.",
  },
  {
    q: "Will you install IKEA cabinets I've already bought?",
    a: "Yes. Tell us what you've ordered and we'll check the plan against your room before install day.",
  },
  {
    q: "Do custom cabinets add more value to a home?",
    a: "A well-designed, well-installed kitchen adds appeal whatever the cabinet type. Custom makes most sense if you plan to stay a long time or your space needs non-standard sizes.",
  },
];

export default function CustomVsIkeaPage() {
  return (
    <>
      <PageHero
        eyebrow="Cabinet guide"
        title="Custom vs IKEA Cabinets: Which Is Right for Your Calgary Kitchen?"
        intro={
          <p>
            Custom vs IKEA cabinets is the biggest decision in most kitchen budgets. Here&apos;s a plain comparison of
            both, plus the semi-custom middle ground, so you can pick with your eyes open. For installation, see{" "}
            <Link href="/kitchen-cabinets-calgary">kitchen cabinets in Calgary</Link>.
          </p>
        }
        photo={photos.cabinets}
        crumbs={[
          { name: "Kitchen Remodeling", path: "/kitchen-remodeling" },
          { name: "Custom vs IKEA Cabinets", path },
        ]}
      />
      <QuickAnswer q={answer.q} a={answer.a} updated={route(path).lastmod} />

      <section aria-labelledby="compare-heading" className="bg-white py-20 md:py-24">
        <div className="container-site prose-site max-w-4xl">
          <h2 id="compare-heading" className="!mt-0">
            IKEA, semi-custom and custom side by side
          </h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">IKEA</th>
                  <th scope="col">Semi-custom</th>
                  <th scope="col">Custom</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, ...v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    {v.map((c) => (
                      <td key={c}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            There&apos;s no single best choice. A carefully installed IKEA kitchen can look better than a badly
            installed custom one.
          </p>
        </div>
      </section>

      <section aria-labelledby="ikea-heading" className="py-20 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="prose-site">
            <h2 id="ikea-heading" className="!mt-0">
              When IKEA is the smart choice
            </h2>
            <ul>
              <li>You&apos;d rather put the money into counters, appliances or an island.</li>
              <li>Your kitchen is a simple rectangle with standard ceiling heights.</li>
              <li>You like modern, flat-panel doors, or plan to add third-party fronts.</li>
              <li>It&apos;s a rental, basement suite or secondary kitchen.</li>
            </ul>
            <h3>What to watch for</h3>
            <ul>
              <li>Odd wall lengths and bulkheads need fillers and careful planning.</li>
              <li>Particleboard doesn&apos;t forgive leaks; a good sink-base mat helps.</li>
              <li>Assembly takes time. Allow for it in the install schedule.</li>
              <li>
                Calgary&apos;s IKEA is in the southeast. Check stock before you plan; a missing cabinet can hold up an
                install.
              </li>
            </ul>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-sand">
              <Image src={photos.farmhouse.src} alt={photos.farmhouse.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-stone">Example photo for illustration.</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="custom-heading" className="bg-sand py-20 md:py-24">
        <div className="container-site prose-site max-w-3xl">
          <h2 id="custom-heading" className="!mt-0">
            When custom cabinets are worth it
          </h2>
          <ul>
            <li>You plan to stay in the home for many years.</li>
            <li>The room has sloped ceilings, uneven walls or awkward corners, common in older Calgary homes.</li>
            <li>You want floor-to-ceiling storage, integrated appliances or a furniture-style island.</li>
            <li>You want a specific wood, stain or finish that isn&apos;t in any catalogue.</li>
          </ul>
          <p>
            The trade-off is cost and lead time, and decisions come early: once a shop starts building, changes are
            expensive.
          </p>
          <h3>The middle ground: semi-custom</h3>
          <p>
            Semi-custom cabinets come in set sizes but with many modifications, like reduced depths, taller uppers and
            special panels, and a wide range of painted and stained finishes. For most family kitchens it&apos;s the
            best balance. See how cabinet choice affects the total in our{" "}
            <Link href="/kitchen-renovation-cost-calgary">kitchen renovation cost guide</Link>.
          </p>
          <h3>Whatever you choose, installation decides the result</h3>
          <p>
            Levelling a long run of cabinets on an uneven floor, scribing panels to crooked walls and lining up every
            door gap is what makes a kitchen look high-end, at every price level.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} eyebrow="FAQ" title="Questions about IKEA and custom cabinets" />
      <QuoteSection
        title="Not sure which cabinets suit your kitchen?"
        text="We'll look at your space and budget and tell you honestly whether IKEA, semi-custom or custom makes sense, then give you a written estimate."
      />
      <PageSchema path={path} name="Custom vs IKEA Cabinets: Which Is Right for Your Calgary Kitchen?" description={metadata.description as string} answer={answer} />
    </>
  );
}
