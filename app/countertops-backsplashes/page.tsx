import Image from "next/image";
import Link from "next/link";
import ContentLayout from "@/components/ContentLayout";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import RelatedLinks from "@/components/RelatedLinks";
import { photos } from "@/lib/images";
import { serviceSchema, type Faq } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const path = "/countertops-backsplashes/";

export const metadata = buildMetadata({
  title: "Quartz Countertops & Backsplashes Calgary",
  description:
    "Countertops and backsplash installation in Calgary: quartz, granite, porcelain, laminate and tile, with honest pros and cons. Request your free estimate.",
  path,
});

const materials = [
  {
    name: "Quartz",
    pros: "Non-porous (no sealing), very consistent colour and pattern, resists stains, huge range of marble-look designs.",
    cons: "Can be damaged by very hot pans; not recommended in direct, strong sunlight over long periods, as some colours can change.",
    best: "Busy family kitchens that want a clean, low-maintenance look.",
  },
  {
    name: "Granite",
    pros: "Natural stone with real depth and movement, very heat-tolerant, every slab is unique.",
    cons: "Porous, so it needs periodic sealing. Pattern varies from slab to slab, so you should choose your actual slab.",
    best: "Homeowners who love natural stone and don't mind a little maintenance.",
  },
  {
    name: "Porcelain (sintered) slabs",
    pros: "Extremely heat, scratch and UV resistant; thin, modern profiles; very realistic stone and concrete looks.",
    cons: "Fabrication and install need specialist skill; edges and corners can chip if hit hard; limited edge profiles.",
    best: "Modern kitchens, and anyone who wants maximum durability.",
  },
  {
    name: "Laminate",
    pros: "The most affordable option, quick to install, and today's patterns look far better than they used to.",
    cons: "Not heat resistant; seams and edges can swell if water sits on them; usually can't do undermount sinks.",
    best: "Budget refreshes, rentals and basement suites.",
  },
];

const faqs: Faq[] = [
  {
    q: "Is quartz or granite better for a Calgary kitchen?",
    a: "Both are excellent. Quartz is lower maintenance and more consistent; granite is natural, very heat-tolerant and every slab is unique. If you want 'set it and forget it', quartz usually wins. If you love natural stone, granite is hard to beat.",
  },
  {
    q: "Can you replace countertops without replacing cabinets?",
    a: "Yes, as long as your cabinets are solid and level. Stone is heavy, so we'll check the cabinet boxes first. New counters often mean a new sink and faucet, and the backsplash usually needs to be redone too.",
  },
  {
    q: "How long does countertop installation take?",
    a: "Stone and porcelain counters are templated after the cabinets are installed, then fabricated off-site before installation. The gap between templating and install depends on the fabricator's schedule. We'll give you the expected timeline when we quote.",
  },
  {
    q: "What's the best backsplash for behind a stove?",
    a: "Porcelain or ceramic tile, or a full-height slab of your countertop material, are both easy to clean and handle heat well. Natural stone tile works too, but it needs sealing.",
  },
  {
    q: "Should the backsplash go all the way to the ceiling?",
    a: "On a range wall or open-shelf wall, a full-height backsplash looks high-end and is easy to clean. Elsewhere, running it to the underside of the upper cabinets is standard and keeps costs down.",
  },
];

export default function CountertopsPage() {
  return (
    <>
      <PageHero
        eyebrow="Countertops & backsplashes"
        title="Countertops & Backsplashes in Calgary"
        intro={
          <p>
            Quartz, granite, porcelain and laminate countertops, plus tile and slab backsplashes, chosen for how you cook and installed
            with clean seams and tight lines.
          </p>
        }
        photo={photos.quartz}
        crumbs={[{ name: "Countertops & Backsplashes", path }]}
      />
      <JsonLd
        data={serviceSchema({
          name: "Countertop & Backsplash Installation in Calgary",
          serviceType: "Countertop and backsplash installation",
          description: "Quartz, granite, porcelain and laminate countertops and tile or slab backsplashes in Calgary and area.",
          path,
        })}
      />

      <ContentLayout
        asideLinks={[
          { href: "#whats-included", label: "What's included" },
          { href: "#materials", label: "Countertop materials compared" },
          { href: "#details", label: "Edges, thickness & seams" },
          { href: "#backsplashes", label: "Backsplash options" },
          { href: "#choosing", label: "How to choose" },
          { href: "#process", label: "Our process" },
          { href: "#faq", label: "FAQ" },
        ]}
      >
        <p className="text-xl leading-relaxed text-charcoal">
          Your countertop is the hardest-working surface in your home. It takes hot pans, red wine, kids&apos; art projects and Sunday
          baking. The right one looks beautiful on day one and still looks good ten years later.
        </p>
        <p>
          We install countertops and backsplashes as part of full <Link href="/kitchen-renovations/">kitchen renovations in Calgary</Link>,
          and as stand-alone upgrades when your cabinets are still in good shape.
        </p>

        <h2 id="whats-included">What&apos;s included</h2>
        <ul>
          <li>Help choosing material, colour, edge profile and thickness</li>
          <li>Removal and disposal of your old countertops and backsplash</li>
          <li>Checking cabinets are level and strong enough for stone</li>
          <li>Templating, fabrication coordination and installation</li>
          <li>Sink and cooktop cut-outs, and sink and faucet installation</li>
          <li>Backsplash tile or slab installation, grout, caulking and outlet extensions</li>
        </ul>

        <h2 id="materials">Countertop materials compared: honest pros and cons</h2>
        <p>Here&apos;s how the most popular countertop materials compare, without the sales pitch.</p>
        <div className="not-prose !mt-8 grid gap-5">
          {materials.map((m) => (
            <div key={m.name} className="rounded-[3px] border border-line bg-white p-6">
              <h3 className="!mt-0 font-heading text-xl font-semibold text-charcoal">{m.name}</h3>
              <dl className="mt-4 grid gap-3 text-[0.98rem] leading-relaxed">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">Pros</dt>
                  <dd className="mt-1 text-ink">{m.pros}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">Cons</dt>
                  <dd className="mt-1 text-ink">{m.cons}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">Best for</dt>
                  <dd className="mt-1 text-ink">{m.best}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
        <p>
          Want a deeper dive? Read{" "}
          <Link href="/resources/quartz-vs-granite-countertops/">quartz vs granite vs porcelain countertops for Calgary kitchens</Link>.
        </p>

        <figure className="!mt-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[3px]">
            <Image src={photos.hero.src} alt={photos.hero.alt} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-stone">A waterfall island in a solid white surface becomes the centrepiece of the room.</figcaption>
        </figure>

        <h2 id="details">Edges, thickness and seams</h2>
        <p>
          Once you&apos;ve chosen a material, a few smaller decisions shape the final look. A simple eased or slightly rounded edge is
          practical and timeless; a mitred edge makes a counter look thicker and more substantial, which suits islands and waterfall
          ends. Thinner profiles feel modern; thicker ones feel more traditional.
        </p>
        <p>
          Seams are unavoidable on longer runs and L-shaped layouts. We plan seam locations with the fabricator to keep them away from
          sinks and cooktops and, where possible, out of your main line of sight. On patterned stone, matching the veining across a seam
          makes a big difference.
        </p>

        <h2 id="backsplashes">Backsplash options</h2>
        <p>
          A backsplash protects your walls and pulls the whole kitchen together. It&apos;s also one of the easiest places to add
          personality.
        </p>
        <ul>
          <li>
            <strong>Ceramic and porcelain tile:</strong> durable, easy to clean and available in every shape, from classic subway to
            zellige-style handmade looks.
          </li>
          <li>
            <strong>Full-height slab:</strong> your countertop material running up the wall. No grout lines, seamless and very high-end.
          </li>
          <li>
            <strong>Natural stone tile:</strong> marble, travertine or slate for texture and warmth. Needs sealing.
          </li>
          <li>
            <strong>Glass tile:</strong> bright and reflective, great in smaller or darker kitchens.
          </li>
        </ul>
        <p>
          Small details matter here: outlets that line up with the tile pattern, clean cuts around windows, and tile ends that finish
          neatly instead of stopping abruptly. That&apos;s where careful tiling experience shows.
        </p>

        <h2 id="choosing">How to choose the right countertop</h2>
        <p>Ask yourself three questions:</p>
        <ol>
          <li>
            <strong>How do you cook?</strong> If hot pans go straight onto the counter, look at granite or porcelain. If spills and
            stains are your worry, quartz is very forgiving.
          </li>
          <li>
            <strong>How much maintenance will you really do?</strong> Be honest. If you won&apos;t reseal stone, choose quartz or
            porcelain.
          </li>
          <li>
            <strong>What&apos;s your budget for the whole kitchen?</strong> Countertops are a big line item. Our{" "}
            <Link href="/kitchen-renovation-cost-calgary/">Calgary kitchen renovation cost guide</Link> shows how they fit with
            everything else.
          </li>
        </ol>
        <p>
          Bring us your Pinterest boards and your worries. We&apos;ll bring samples and an honest opinion. Pairing counters with new
          cabinets? See <Link href="/cabinets/">cabinet installation and replacement</Link>.
        </p>
      </ContentLayout>

      <ProcessSteps id="process" title="From samples to a finished countertop." />
      <FaqSection faqs={faqs} title="Countertop & backsplash FAQ." />
      <CtaBand title="Let's find the right countertop for your kitchen." />
      <RelatedLinks
        links={[
          { href: "/kitchen-renovation-cost-calgary/", title: "Kitchen renovation costs", text: "How countertops fit into the overall cost of a kitchen." },
          { href: "/cabinets/", title: "Cabinet installation", text: "Custom, semi-custom and IKEA cabinets that can carry stone." },
          { href: "/kitchen-renovations/", title: "Full kitchen renovations", text: "Plan the whole kitchen around your new surfaces." },
          { href: "/contact/", title: "Request a countertop quote", text: "Tell us what you have in mind and we'll set up a visit." },
        ]}
      />
    </>
  );
}
