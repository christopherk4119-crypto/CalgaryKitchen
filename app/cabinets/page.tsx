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

const path = "/cabinets/";

export const metadata = buildMetadata({
  title: "Kitchen Cabinets Calgary | Installation & Replacement",
  description:
    "Kitchen cabinet installation and replacement in Calgary: custom, semi-custom and IKEA kitchens, installed level, square and built to last. Get a quote.",
  path,
});

const faqs: Faq[] = [
  {
    q: "Do you install IKEA kitchen cabinets in Calgary?",
    a: "Yes. We assemble and install IKEA kitchens, including scribing filler panels, levelling on uneven floors, and fitting countertops and appliances. IKEA can be excellent value. The quality of the install is what makes it look custom.",
  },
  {
    q: "Should I replace or reface my kitchen cabinets?",
    a: "If the cabinet boxes are solid, dry and in a layout you like, refacing or painting can be a smart, lower-cost option. If the boxes are water-damaged, sagging, or the layout doesn't work, replacing them is usually the better long-term investment. We'll look at yours and tell you honestly.",
  },
  {
    q: "How long do new cabinets take to arrive?",
    a: "Lead times vary a lot by supplier and cabinet type. IKEA stock items can be quick, while semi-custom and custom cabinetry take longer to build. We confirm the lead time when we order and schedule your project around it.",
  },
  {
    q: "Can you install cabinets I bought myself?",
    a: "Often, yes. Let us know the brand and send us the layout early. We'll check that everything fits the space before installation day, so there are no surprises.",
  },
  {
    q: "What's the difference between custom and semi-custom cabinets?",
    a: "Semi-custom cabinets come in standard sizes with lots of options for finishes, accessories and modifications. Custom cabinets are built to the exact dimensions of your space, so they can use every inch and fit unusual walls and ceilings.",
  },
];

export default function CabinetsPage() {
  return (
    <>
      <PageHero
        eyebrow="Cabinets"
        title="Kitchen Cabinet Installation & Replacement in Calgary"
        intro={
          <p>
            Cabinets set the look, the storage and the feel of your kitchen. We help you choose between custom, semi-custom and IKEA
            options, then install them level, square and built to last.
          </p>
        }
        photo={photos.cabinets}
        crumbs={[{ name: "Cabinets", path }]}
      />
      <JsonLd
        data={serviceSchema({
          name: "Kitchen Cabinet Installation & Replacement in Calgary",
          serviceType: "Kitchen cabinet installation",
          description: "Custom, semi-custom and IKEA kitchen cabinet installation and replacement in Calgary and area.",
          path,
        })}
      />

      <ContentLayout
        asideLinks={[
          { href: "#whats-included", label: "What's included" },
          { href: "#cabinet-types", label: "Custom vs semi-custom vs IKEA" },
          { href: "#reface-or-replace", label: "Reface or replace?" },
          { href: "#details", label: "Details that matter" },
          { href: "#process", label: "Our process" },
          { href: "#faq", label: "FAQ" },
        ]}
      >
        <p className="text-xl leading-relaxed text-charcoal">
          Cabinets are usually the biggest single line in a kitchen budget, and the thing you touch most every day. Doors that close
          softly, drawers that hold your heaviest pots, a pantry where you can actually find things: that&apos;s what good cabinetry feels
          like to live with.
        </p>
        <p>
          We install kitchen cabinets across Calgary, from straightforward replacements in the same layout to full custom kitchens with
          islands, pantry walls and built-in appliances.
        </p>

        <h2 id="whats-included">What&apos;s included in cabinet installation</h2>
        <ul>
          <li>Measuring and layout planning, including appliance openings, fillers and clearances</li>
          <li>Help choosing door styles, finishes, hardware and interior organizers</li>
          <li>Careful removal of your existing cabinets</li>
          <li>Wall and floor prep, so cabinets sit level even on older, uneven floors</li>
          <li>Installation, adjustment and alignment of doors, drawers and panels</li>
          <li>Crown moulding, light rails, end panels and toe kicks for a finished, built-in look</li>
          <li>
            Coordination with your <Link href="/countertops-backsplashes/">countertop and backsplash installation</Link>
          </li>
        </ul>

        <h2 id="cabinet-types">Custom vs semi-custom vs IKEA cabinets</h2>
        <p>There&apos;s no single &quot;best&quot; cabinet. The right choice depends on your space, your budget and how long you plan to stay in the home.</p>

        <h3>IKEA kitchen cabinets</h3>
        <p>
          <strong>Pros:</strong> Great value, clean modern styles, excellent drawer hardware, and a huge range of organizers. Third-party
          door makers can give IKEA boxes a more custom look.
        </p>
        <p>
          <strong>Cons:</strong> Standard sizes mean more filler panels in awkward spaces. Boxes are particleboard, so they don&apos;t
          tolerate long-term water exposure well. Quality depends heavily on how well they&apos;re installed.
        </p>
        <p>
          <strong>Best for:</strong> Budget-conscious remodels, rentals, basement suites, and modern kitchens with straightforward
          layouts. Read our full comparison:{" "}
          <Link href="/resources/ikea-vs-custom-kitchen-cabinets/">IKEA vs semi-custom vs custom kitchen cabinets</Link>.
        </p>

        <h3>Semi-custom cabinets</h3>
        <p>
          <strong>Pros:</strong> A big step up in finish options, box construction and sizes. Many lines offer modified depths and
          widths, painted and stained finishes, and better-fitting fillers.
        </p>
        <p>
          <strong>Cons:</strong> Costs more than IKEA and takes longer to arrive. Still built from standard increments, so very unusual
          spaces can be a challenge.
        </p>
        <p>
          <strong>Best for:</strong> Most family kitchens. It&apos;s the sweet spot between price, quality and flexibility.
        </p>

        <h3>Custom cabinets</h3>
        <p>
          <strong>Pros:</strong> Built to the exact dimensions of your kitchen. Floor-to-ceiling storage, angled walls, bulkheads,
          furniture-style islands and any finish you can imagine.
        </p>
        <p>
          <strong>Cons:</strong> The highest cost and the longest lead time. Decisions need to be made early, and changes later are
          expensive.
        </p>
        <p>
          <strong>Best for:</strong> Full renovations, homes you plan to stay in for a long time, and spaces where standard sizes waste
          too much room.
        </p>

        <figure className="!mt-10">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[3px]">
            <Image src={photos.classic.src} alt={photos.classic.alt} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-stone">Two-tone cabinetry with dark lowers and lighter uppers keeps a classic kitchen feeling warm.</figcaption>
        </figure>

        <h2 id="reface-or-replace">Reface, paint or replace?</h2>
        <p>
          If your cabinets are structurally sound, you may not need new ones. Painting or refacing (new doors and drawer fronts on the
          existing boxes) can transform a kitchen for a fraction of the cost of replacing.
        </p>
        <p>Replacement is usually the better choice when:</p>
        <ul>
          <li>The boxes are swollen or stained from water damage, often under the sink or beside the dishwasher</li>
          <li>Shelves are sagging or drawers are falling apart</li>
          <li>The layout doesn&apos;t work for you and you want to change it anyway</li>
          <li>You&apos;re changing countertops to something heavy, like stone, and the boxes aren&apos;t up to it</li>
        </ul>
        <p>We&apos;ll look at your cabinets in person and tell you honestly which way we&apos;d go if it were our kitchen.</p>

        <h2 id="details">The details that make cabinets feel high-end</h2>
        <ul>
          <li>
            <strong>Soft-close hinges and full-extension drawers:</strong> worth it on every cabinet.
          </li>
          <li>
            <strong>Deep drawers instead of lower doors:</strong> far easier for pots, pans and dishes.
          </li>
          <li>
            <strong>Cabinets to the ceiling:</strong> more storage, and no dusty gap on top.
          </li>
          <li>
            <strong>Under-cabinet lighting:</strong> planned before install, so wiring is hidden. More on{" "}
            <Link href="/kitchen-renovations/#lighting-flooring">kitchen lighting</Link>.
          </li>
          <li>
            <strong>Tight, consistent gaps:</strong> carefully adjusted doors are the difference between &quot;nice&quot; and
            &quot;wow.&quot;
          </li>
        </ul>
        <h3>Storage ideas worth planning in</h3>
        <p>
          The best time to add smart storage is before the cabinets are ordered. A few ideas homeowners are always glad they included:
          a tall pull-out pantry beside the fridge, a drawer with dividers for spices beside the range, a pull-out for garbage and
          recycling next to the sink, vertical dividers for baking sheets and cutting boards, and an appliance garage to keep the toaster
          and coffee maker off the counter. Corner cabinets are notorious for wasted space, so plan them carefully.
        </p>
        <p>
          Planning your budget? Cabinets are one of the biggest cost drivers in a kitchen. See our{" "}
          <Link href="/kitchen-renovation-cost-calgary/">kitchen renovation cost guide for Calgary</Link>.
        </p>
      </ContentLayout>

      <ProcessSteps id="process" title="How your new cabinets come together." />
      <FaqSection faqs={faqs} title="Kitchen cabinet FAQ." />
      <CtaBand title="Ready for cabinets you'll love opening every day?" />
      <RelatedLinks
        links={[
          { href: "/kitchen-renovation-cost-calgary/", title: "Kitchen renovation costs", text: "What drives the price, and where cabinets fit in your budget." },
          { href: "/countertops-backsplashes/", title: "Countertops & backsplashes", text: "Pick the right surface to sit on your new cabinets." },
          { href: "/kitchen-renovations/", title: "Full kitchen renovations", text: "Layout changes, plumbing, electrical, lighting and flooring." },
          { href: "/contact/", title: "Request a cabinet quote", text: "Tell us about your kitchen and we'll set up a visit." },
        ]}
      />
    </>
  );
}
