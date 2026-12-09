import Link from "next/link";
import type { ReactNode } from "react";
import { photos, type Photo } from "@/lib/images";
import type { Faq } from "@/lib/schema";
import type { site } from "@/lib/site";

/**
 * Service pages: one typed entry each, rendered by components/ServicePage.tsx at app/[service]/page.tsx.
 * Rules: no invented facts, no prices unless site.pricing has a confirmed one, no headings reused across pages.
 */
export type Service = {
  path: string;
  /** <title>, under 60 chars, keyword first */
  title: string;
  /** 120–155 chars, includes the phone number */
  description: string;
  h1: string;
  eyebrow: string;
  parent?: string;
  photo: Photo;
  /** First sentence contains the page's phrase. */
  intro: ReactNode;
  schema: { name: string; serviceType: string };
  /** Answer-first block (AEO): the question people actually ask, answered in 40–70 self-contained words. */
  answer: { q: string; a: string };
  priceKey?: keyof Omit<typeof site.pricing, "tiers">;
  included: { heading: string; intro?: ReactNode; items: string[] };
  notIncluded: { heading: string; items: string[] };
  sections: { heading: string; body: ReactNode; photo?: Photo }[];
  cost: { heading: string; body: ReactNode };
  process: { heading: string; steps: { title: string; text: string }[] };
  local: { heading: string; body: ReactNode };
  related: { heading: string; links: { href: string; label: string }[] };
  faqs: { heading: string; items: Faq[] };
  cta: { title: string; text: string };
};

const hub = { href: "/kitchen-remodeling", label: "Kitchen remodeling in Calgary" };

export const services: Service[] = [
  // ───────────────────────────────── CABINETS ─────────────────────────────────
  {
    path: "/kitchen-cabinets-calgary",
    title: "Kitchen Cabinets Calgary | Custom & IKEA Installs",
    description:
      "Kitchen cabinets in Calgary: custom, semi-custom and IKEA cabinet supply and installation, plus refacing and painting. Call (825) 454-7888.",
    h1: "Kitchen Cabinets in Calgary",
    eyebrow: "Custom · Semi-custom · IKEA",
    parent: "/kitchen-remodeling",
    photo: photos.cabinets,
    intro: (
      <p>
        Kitchen cabinets in Calgary, supplied and installed: custom, semi-custom or IKEA, fitted level and square so
        doors close properly and counters sit flat. Cabinets are usually one part of a bigger{" "}
        <Link href={hub.href}>kitchen renovation</Link>, but we also take on cabinet-only jobs.
      </p>
    ),
    schema: { name: "Kitchen cabinet installation in Calgary", serviceType: "Kitchen cabinet installation" },
    answer: {
      q: "What does kitchen cabinet installation include?",
      a: "Kitchen cabinet installation covers measuring and planning the layout, removing the old cabinets, assembling flat-pack or IKEA boxes, and fitting the new cabinets level and secured to studs, followed by fillers, end panels, crown, hardware and door adjustment. Countertops, plumbing, electrical and flooring are separate jobs. Custom, semi-custom and IKEA cabinets can all be installed.",
    },
    priceKey: "cabinets",
    included: {
      heading: "What a cabinet job covers",
      items: [
        "Measuring the room and planning the layout with you",
        "Help choosing between custom, semi-custom and IKEA cabinets",
        "Removing and disposing of the old cabinets",
        "Assembly (for flat-pack and IKEA) and installation",
        "Levelling, shimming and securing to studs",
        "Fillers, scribes, end panels, crown and light rail",
        "Doors and drawers adjusted, hardware installed",
      ],
    },
    notIncluded: {
      heading: "Quoted separately, if you need them",
      items: [
        "Countertops (templated after the cabinets are in)",
        "Moving plumbing, gas or electrical (licensed trades and permits)",
        "Flooring under the new cabinet footprint",
        "Drywall repairs and painting beyond the cabinet area",
      ],
    },
    sections: [
      {
        heading: "Custom, semi-custom or IKEA: what's the real difference?",
        photo: photos.shaker,
        body: (
          <>
            <p>
              <strong>Custom cabinets</strong> are built to the millimetre for your room, in any size, finish or
              wood. They fill awkward corners and odd ceiling heights without big filler strips, and they take the
              longest to arrive.
            </p>
            <p>
              <strong>Semi-custom</strong> lines come in set sizes with lots of door, finish and organiser options.
              For most kitchens they're the middle ground on price, lead time and flexibility.
            </p>
            <p>
              <strong>IKEA</strong> cabinets are the lowest-cost route to a new kitchen, and well-installed IKEA
              boxes can look sharp, especially with third-party doors. The catch is fixed sizes and a lot of
              assembly. We compare all three in detail in{" "}
              <Link href="/custom-vs-ikea-cabinets-calgary">custom vs IKEA cabinets</Link>.
            </p>
          </>
        ),
      },
      {
        heading: "Refacing or painting instead of replacing",
        body: (
          <>
            <p>
              If your cabinet boxes are solid and the layout works, you may not need new cabinets at all. Refacing
              replaces the doors and drawer fronts and covers the frames; painting refinishes what you have. Both
              cost less and take less time than a full replacement.
            </p>
            <p>
              They don't fix a bad layout, sagging particleboard or water damage under the sink. When we look at
              your kitchen we'll tell you honestly which camp yours is in.
            </p>
          </>
        ),
      },
    ],
    cost: {
      heading: "What do new kitchen cabinets cost in Calgary?",
      body: (
        <>
          <p>
            Cabinets are usually the single biggest line in a kitchen budget. The price swings with how many linear
            feet you need, the cabinet type (custom, semi-custom or IKEA), the door style and finish, and the
            interior fittings: drawers, pull-outs and organisers add up faster than people expect.
          </p>
          <p>
            We give you a written, itemised quote after measuring, so you can see exactly where the money goes and
            where you could save.
          </p>
        </>
      ),
    },
    process: {
      heading: "From measuring to the last door adjustment",
      steps: [
        { title: "Measure", text: "We measure the room, note plumbing, vents and outlets, and talk about how you use the kitchen." },
        { title: "Layout & order", text: "You approve a layout and finishes. Cabinets are ordered, or IKEA boxes are bought and delivered." },
        { title: "Tear-out", text: "Old cabinets come out, and walls are checked and prepped for the new ones." },
        { title: "Install", text: "Uppers and lowers go in level and square, secured to studs, with fillers and panels fitted." },
        { title: "Finish & adjust", text: "Crown, trim and hardware go on, and every door and drawer is adjusted. Then counters can be templated." },
      ],
    },
    local: {
      heading: "Cabinets in Calgary homes: what we watch for",
      body: (
        <>
          <p>
            Floors and walls are rarely flat or plumb, and that's especially true in older inner-city homes and the
            1960s–80s houses across established communities in every quadrant. Getting a long run of cabinets level
            is where most of the install time goes.
          </p>
          <p>
            Calgary's dry air is hard on wood. Solid-wood doors and panels can shrink or move as the seasons change,
            so we let wood products acclimatise indoors before installing, and avoid fitting them tight against
            heat sources.
          </p>
          <p>
            Swapping cabinets in the same spots normally doesn't need a City of Calgary building permit, but moving
            a sink, gas range or circuits brings in plumbing, gas or electrical permits. We'll confirm what your
            project needs before work starts.
          </p>
        </>
      ),
    },
    related: {
      heading: "Planning the rest of the kitchen",
      links: [
        hub,
        { href: "/kitchen-countertops-calgary", label: "Kitchen countertops" },
        { href: "/kitchen-islands-calgary", label: "Kitchen islands" },
        { href: "/custom-vs-ikea-cabinets-calgary", label: "Custom vs IKEA cabinets" },
      ],
    },
    faqs: {
      heading: "Kitchen cabinet questions",
      items: [
        {
          q: "Do you install IKEA kitchen cabinets?",
          a: "Yes. We assemble and install IKEA kitchens, including levelling, securing to studs, fillers, panels and hardware. You can buy the cabinets yourself or we can help plan the order.",
        },
        {
          q: "Can I just replace the cabinet doors?",
          a: "Often, yes. If the boxes are sound and you like the layout, new doors and drawer fronts (refacing) or painting can give the kitchen a new look for less than full replacement.",
        },
        {
          q: "Do I need a permit to replace kitchen cabinets in Calgary?",
          a: "Replacing cabinets in the same layout usually doesn't need a building permit. Moving plumbing, gas or electrical, or removing a wall, does need permits. We confirm this for your project before work starts.",
        },
        {
          q: "When are countertops installed?",
          a: "After the cabinets. Stone and quartz counters are templated once the cabinets are installed and level, then fabricated to those exact measurements.",
        },
        {
          q: "How long do new cabinets take to arrive?",
          a: "It depends on the supplier and cabinet type. IKEA is usually fastest and custom the slowest. We'll give you the supplier's current lead time with your quote.",
        },
      ],
    },
    cta: {
      title: "Talk to us about new cabinets",
      text: "Tell us about your kitchen and what you'd like to change. We'll come and measure, talk through custom, semi-custom and IKEA options, and give you a written estimate.",
    },
  },

  // ─────────────────────────────── COUNTERTOPS ───────────────────────────────
  {
    path: "/kitchen-countertops-calgary",
    title: "Kitchen Countertops Calgary | Quartz & Granite",
    description:
      "Kitchen countertops in Calgary: quartz, granite, porcelain and laminate, templated and installed with sinks and backsplash. Call (825) 454-7888.",
    h1: "Kitchen Countertops in Calgary",
    eyebrow: "Quartz · Granite · Porcelain · Laminate",
    parent: "/kitchen-remodeling",
    photo: photos.quartz,
    intro: (
      <p>
        Kitchen countertops in Calgary, from choosing the material to the final sink hookup: quartz, granite,
        porcelain or laminate, templated to your cabinets and installed by people who also handle the rest of your{" "}
        <Link href={hub.href}>kitchen remodel</Link>.
      </p>
    ),
    schema: { name: "Kitchen countertop installation in Calgary", serviceType: "Countertop installation" },
    answer: {
      q: "Which kitchen countertop material is best?",
      a: "For most busy kitchens, quartz is the easiest to live with: it needs no sealing and resists stains. Granite suits people who want natural stone and handles heat well, but needs periodic sealing. Porcelain is very hard and heat-resistant but can chip at the edges. Laminate is the lowest-cost option but isn't heat-proof.",
    },
    priceKey: "countertops",
    included: {
      heading: "What's part of a countertop replacement",
      items: [
        "Help choosing a material and edge profile",
        "Removing and disposing of the old counters",
        "Checking the cabinets are level and strong enough for stone",
        "Templating, fabrication and installation (with a fabricator for stone)",
        "Sink and cooktop cut-outs, undermount sink setting",
        "Disconnecting and reconnecting the sink and faucet",
      ],
    },
    notIncluded: {
      heading: "Not part of a countertop job",
      items: [
        "A new backsplash (often done right after, quoted separately)",
        "Moving the sink or cooktop to a new spot",
        "Replacing cabinets that can't support stone",
        "New appliances",
      ],
    },
    sections: [
      {
        heading: "Quartz, granite, porcelain or laminate?",
        body: (
          <>
            <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col">Material</th>
                  <th scope="col">Good at</th>
                  <th scope="col">Watch out for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Quartz</strong>
                  </td>
                  <td>Consistent colour, no sealing, very stain-resistant</td>
                  <td>Can be marked by very hot pans; visible seams on long runs</td>
                </tr>
                <tr>
                  <td>
                    <strong>Granite</strong>
                  </td>
                  <td>Natural one-of-a-kind patterns, handles heat well</td>
                  <td>Needs periodic sealing; slabs vary, so pick yours in person</td>
                </tr>
                <tr>
                  <td>
                    <strong>Porcelain</strong>
                  </td>
                  <td>Thin, very hard, heat- and UV-resistant</td>
                  <td>Edges and corners can chip; fewer fabricators work with it</td>
                </tr>
                <tr>
                  <td>
                    <strong>Laminate</strong>
                  </td>
                  <td>Lowest cost, many looks, quick to install</td>
                  <td>Not heat-proof; seams and edges can swell if water sits on them</td>
                </tr>
              </tbody>
            </table>
            </div>
            <p>
              For most busy family kitchens, quartz is the easy-care choice. If you love the look of natural stone,
              granite is still a great counter. We'll talk through how you cook before recommending one.
            </p>
          </>
        ),
      },
    ],
    cost: {
      heading: "What decides the price of a new countertop?",
      body: (
        <>
          <p>
            The material and the slab you choose matter most, followed by square footage, the number of seams,
            edge profile, and cut-outs for sinks, cooktops and faucets. Removing heavy old counters (like tile or
            stone) also adds time.
          </p>
          <p>Your estimate lists the material, square footage and every cut-out, so nothing is a surprise on install day.</p>
        </>
      ),
    },
    process: {
      heading: "How a countertop gets from slab to kitchen",
      steps: [
        { title: "Choose", text: "Pick the material, colour and edge. For natural stone, you choose the actual slab." },
        { title: "Template", text: "Once cabinets are level and in place, the counters are measured precisely, including sink and cooktop positions." },
        { title: "Fabricate", text: "The fabricator cuts and polishes the pieces to the template." },
        { title: "Install", text: "Counters are set, seamed, and the sink is mounted. The sink and faucet are reconnected." },
      ],
    },
    local: {
      heading: "Counters in Calgary kitchens",
      body: (
        <>
          <p>
            Stone counters are heavy. In older Calgary homes we check that existing cabinets are sound and level
            before putting new quartz or granite on them. If they aren't, it's better to know before the slab is
            cut.
          </p>
          <p>
            In winter, deliveries and slab handling still go ahead, but icy driveways and steps matter when two
            people are carrying a slab. We'll talk through access before install day.
          </p>
        </>
      ),
    },
    related: {
      heading: "Related kitchen work",
      links: [
        hub,
        { href: "/kitchen-backsplash-calgary", label: "Kitchen backsplash installation" },
        { href: "/kitchen-islands-calgary", label: "Kitchen islands" },
        { href: "/kitchen-cabinets-calgary", label: "Kitchen cabinets" },
      ],
    },
    faqs: {
      heading: "Countertop questions",
      items: [
        {
          q: "Is quartz or granite better for a kitchen?",
          a: "Quartz is lower maintenance: no sealing and very stain-resistant. Granite is natural stone with unique patterns and handles heat well, but needs periodic sealing. Both are durable kitchen counters.",
        },
        {
          q: "Can you put new countertops on my existing cabinets?",
          a: "Often, yes, if the cabinets are level, solid and in good shape. We check before quoting, because stone is heavy and needs a sound base.",
        },
        {
          q: "Will my backsplash be damaged when the counters come out?",
          a: "Usually the bottom row of tile is affected, because it sits on the old counter. Many people replace the backsplash at the same time. We'll tell you what to expect when we see it.",
        },
        {
          q: "How long am I without a sink?",
          a: "Between removing the old counters and installing the new ones you won't have a working kitchen sink. We'll give you the expected gap for your job and schedule to keep it short.",
        },
      ],
    },
    cta: {
      title: "Get a countertop estimate",
      text: "Send us a few photos of your kitchen and what you have in mind, or call. We'll measure, go over materials and give you a written estimate.",
    },
  },

  // ───────────────────────────────── ISLANDS ─────────────────────────────────
  {
    path: "/kitchen-islands-calgary",
    title: "Kitchen Islands Calgary | Custom Built & Installed",
    description:
      "Kitchen islands in Calgary, custom built and installed: seating, storage, sinks and outlets, sized to fit your kitchen. Call (825) 454-7888.",
    h1: "Kitchen Islands in Calgary",
    eyebrow: "Custom built & installed",
    parent: "/kitchen-remodeling",
    photo: photos.island,
    intro: (
      <p>
        Kitchen islands in Calgary, custom built and installed: we plan the size, seating and storage around how
        your family actually uses the room, then build it as part of your <Link href={hub.href}>kitchen remodeling</Link>{" "}
        project or as a stand-alone upgrade.
      </p>
    ),
    schema: { name: "Custom kitchen island installation in Calgary", serviceType: "Kitchen island construction" },
    answer: {
      q: "How much space do you need for a kitchen island?",
      a: "Plan for roughly 1 metre (about 36–42 inches) of clear walkway on each working side of a kitchen island, and more where two people cook or an appliance door opens into the aisle. If the room can't spare that, a narrower island, a peninsula or a movable cart usually works better than squeezing a full island in.",
    },
    priceKey: "islands",
    included: {
      heading: "What goes into building an island",
      items: [
        "Checking clearances so the island fits and the room still flows",
        "Designing the size, seating overhang and storage",
        "Building from cabinet boxes, with finished end and back panels",
        "Anchoring the island securely to the floor",
        "Coordinating the countertop to fit",
        "Planning for outlets, a sink or a cooktop if you want them",
      ],
    },
    notIncluded: {
      heading: "These add to the scope",
      items: [
        "Running plumbing to an island sink (licensed plumber, permit)",
        "New circuits or a cooktop in the island (licensed electrician, permit)",
        "Patching flooring where an old island or peninsula was removed",
        "Pendant lights and the wiring to them",
      ],
    },
    sections: [
      {
        heading: "Does your kitchen have room for an island?",
        body: (
          <>
            <p>
              An island needs walkways around it. A common rule of thumb is roughly 1 metre (about 36–42 inches)
              of clear space between the island and the counters around it, and more if two people cook at once
              or the dishwasher opens into that aisle.
            </p>
            <p>
              If the room is tight, a narrower island, a peninsula or a movable cart can give you the extra
              counter space without making the kitchen feel cramped. We'll measure and tell you honestly what fits.
            </p>
          </>
        ),
      },
      {
        heading: "Seating, storage, sink or cooktop?",
        body: (
          <>
            <p>
              <strong>Seating</strong> needs a counter overhang and leg room; plan on space for each stool so
              people aren't elbow to elbow. <strong>Storage</strong> facing the work side (deep drawers for pots,
              a bin pull-out) makes an island far more useful.
            </p>
            <p>
              Adding a <strong>sink or cooktop</strong> means running plumbing, venting or electrical across the
              floor, which adds cost and permits. It can still be worth it, especially in an open-plan room. Most
              islands also need at least one outlet to meet electrical code.
            </p>
          </>
        ),
      },
    ],
    cost: {
      heading: "How much does a custom kitchen island cost?",
      body: (
        <>
          <p>
            Size, cabinet type and countertop material set the base price. Plumbing for a sink, electrical for a
            cooktop or outlets, and moving or removing an existing peninsula are the things that make an island
            cost much more.
          </p>
          <p>We price each of those separately in your estimate, so you can decide what's worth it.</p>
        </>
      ),
    },
    process: {
      heading: "Building your island, step by step",
      steps: [
        { title: "Measure the room", text: "We check clearances, traffic flow and where plumbing and wiring could run." },
        { title: "Design", text: "Size, seating, storage and any sink, cooktop or outlets are agreed and drawn up." },
        { title: "Rough-ins", text: "If needed, licensed trades run plumbing and electrical under the floor or through the cabinet." },
        { title: "Build & anchor", text: "The island is assembled, panelled and fixed securely to the floor." },
        { title: "Counter & finish", text: "The top is templated and installed, then hardware, fixtures and outlets are finished." },
      ],
    },
    local: {
      heading: "Islands in Calgary floor plans",
      body: (
        <>
          <p>
            Many 1990s and newer suburban homes, in communities like Tuscany, Royal Oak, Auburn Bay or Aspen Woods,
            were built with open kitchens that suit an island well. Older homes often have closed-off kitchens,
            where an island might mean removing a wall.
          </p>
          <p>
            Removing or altering a wall, especially a load-bearing one, needs a City of Calgary building permit and
            often an engineer. Running plumbing or wiring to an island needs trade permits too. We'll confirm what
            your project needs before you commit.
          </p>
        </>
      ),
    },
    related: {
      heading: "Other parts of the kitchen",
      links: [
        hub,
        { href: "/kitchen-cabinets-calgary", label: "Kitchen cabinets" },
        { href: "/kitchen-countertops-calgary", label: "Quartz & granite countertops" },
      ],
    },
    faqs: {
      heading: "Kitchen island questions",
      items: [
        {
          q: "How much space do I need around a kitchen island?",
          a: "A common guideline is about 1 metre (36–42 inches) of clear walkway on each working side, more if two people cook together or appliance doors open into the aisle. We measure before recommending a size.",
        },
        {
          q: "Can you add a sink to my island?",
          a: "Usually, yes. It means running supply and drain lines under the floor, which needs a licensed plumber and a permit. Access from the basement makes it easier.",
        },
        {
          q: "Can my island match my existing cabinets?",
          a: "Sometimes. If your cabinet line is still available we can match it. If not, many people choose a contrasting island colour on purpose, which often looks better than a near-match.",
        },
        {
          q: "Does an island need an electrical outlet?",
          a: "Most kitchen islands need at least one receptacle under the electrical code, and it's handy anyway for small appliances. A licensed electrician installs it.",
        },
      ],
    },
    cta: {
      title: "Plan your kitchen island",
      text: "Tell us about your kitchen and how you'd use an island. We'll measure, check what fits and give you a written estimate.",
    },
  },

  // ──────────────────────────────── BACKSPLASH ────────────────────────────────
  {
    path: "/kitchen-backsplash-calgary",
    title: "Kitchen Backsplash Calgary | Tile Installation",
    description:
      "Kitchen backsplash installation in Calgary: subway, mosaic, porcelain and slab backsplashes, with proper prep and clean grout lines. Call (825) 454-7888.",
    h1: "Kitchen Backsplash Installation in Calgary",
    eyebrow: "Tile & slab backsplashes",
    parent: "/kitchen-remodeling",
    photo: photos.subway,
    intro: (
      <p>
        Kitchen backsplash installation in Calgary, from classic subway tile to full-height slab: careful layout,
        proper wall prep and clean grout lines. It's the quickest way to change the look of a kitchen, on its own or
        as part of a full <Link href={hub.href}>kitchen renovation</Link>.
      </p>
    ),
    schema: { name: "Kitchen backsplash tile installation in Calgary", serviceType: "Backsplash tile installation" },
    answer: {
      q: "What is the easiest kitchen backsplash to keep clean?",
      a: "Large-format porcelain tile, or a quartz slab matching the countertop, is the easiest backsplash to keep clean because there are few or no grout lines to stain. With smaller tile such as subway or mosaic, a darker or epoxy grout hides marks better. Natural stone looks great but needs sealing and more care behind the stove.",
    },
    priceKey: "backsplash",
    included: {
      heading: "What a backsplash install includes",
      items: [
        "Help choosing tile and planning the layout",
        "Removing the old backsplash, if there is one",
        "Wall repair and prep so the tile sits flat",
        "Tile setting with planned cuts around outlets and windows",
        "Grouting and sealing (where the tile needs it)",
        "Caulking the joint where the tile meets the counter",
        "Outlet box extenders and cover plates reinstalled",
      ],
    },
    notIncluded: {
      heading: "Not included unless we agree it",
      items: [
        "Moving outlets or adding under-cabinet lighting (electrician)",
        "Replacing the countertop",
        "Major drywall replacement if the wall behind is damaged",
        "Supplying tile you've already bought",
      ],
    },
    sections: [
      {
        heading: "Choosing a backsplash that's easy to live with",
        body: (
          <>
            <p>
              <strong>Ceramic subway tile</strong> is affordable, easy to clean and suits almost any kitchen.
              <strong> Porcelain</strong> is harder and less porous. <strong>Mosaics and natural stone</strong> add
              texture but take longer to install and stone needs sealing. A <strong>slab backsplash</strong> in the
              same quartz as your counters means no grout lines at all.
            </p>
            <p>
              Larger tiles and darker or epoxy grout make for less cleaning behind the stove. If you're torn between
              two tiles, we can set a few out on the counter so you can see them in your light.
            </p>
          </>
        ),
      },
    ],
    cost: {
      heading: "What does a tile backsplash cost to install?",
      body: (
        <>
          <p>
            The tile itself and the square footage are the start. Small tiles, mosaics, patterns like herringbone,
            lots of outlets and window returns all add labour. Taking off an old tile backsplash and repairing the
            wall behind it adds more.
          </p>
          <p>We quote labour and materials separately, so you can see the effect of choosing a different tile.</p>
        </>
      ),
    },
    process: {
      heading: "How we install a backsplash",
      steps: [
        { title: "Choose & plan", text: "Pick the tile, then plan the layout so cuts land in sensible places and the pattern is centred." },
        { title: "Prep", text: "Remove any old tile, repair the drywall and protect the counters." },
        { title: "Set tile", text: "Tile is set level, with outlet extenders fitted so cover plates sit flush." },
        { title: "Grout & finish", text: "Grout, clean, seal if needed, and caulk the counter joint. Outlets are re-covered." },
      ],
    },
    local: {
      heading: "Backsplashes in older Calgary kitchens",
      body: (
        <>
          <p>
            In homes built before about 1990, drywall joint compound and some older materials can contain asbestos.
            Before we tear out an old backsplash in an older house, testing is the safe step, and it's quick.
          </p>
          <p>
            Calgary's dry winters can make grout cure differently from a humid summer. We follow the manufacturer's
            cure times rather than rushing the sealing step.
          </p>
        </>
      ),
    },
    related: {
      heading: "Often done alongside a backsplash",
      links: [
        hub,
        { href: "/kitchen-countertops-calgary", label: "Kitchen countertops" },
        { href: "/kitchen-cabinets-calgary", label: "Kitchen cabinets" },
      ],
    },
    faqs: {
      heading: "Backsplash questions",
      items: [
        {
          q: "Can you tile over my existing backsplash?",
          a: "Sometimes, if the old tile is solid and flat, but it adds thickness at outlets and the counter edge. Usually removing it gives a cleaner result. We'll recommend one after seeing it.",
        },
        {
          q: "What's the easiest backsplash to keep clean?",
          a: "Large-format porcelain tile or a quartz slab, because there are few or no grout lines. With smaller tile, a darker or epoxy grout hides stains better.",
        },
        {
          q: "Should the backsplash go up to the ceiling?",
          a: "Behind open shelves or a range hood, full-height tile looks great and is easy to wipe. Elsewhere, ending under the upper cabinets is standard. It's mostly a design choice and a cost choice.",
        },
        {
          q: "Can I supply my own tile?",
          a: "Yes. Let us know the tile and quantity so we can check it suits the wall and that you've allowed extra for cuts and breakage.",
        },
      ],
    },
    cta: {
      title: "Ready for a new backsplash?",
      text: "Send a photo of your current backsplash and the tile you like, or give us a call. We'll measure and give you a written estimate.",
    },
  },

  // ──────────────────────────────── BATHROOM ────────────────────────────────
  {
    path: "/bathroom-renovation-calgary",
    title: "Bathroom Renovations Calgary | Full Remodels",
    description:
      "Bathroom renovations in Calgary: full remodels, tub-to-shower conversions, tile, vanities and fixtures, planned and built by one team. Call (825) 454-7888.",
    h1: "Bathroom Renovations in Calgary",
    eyebrow: "Full bathroom remodels",
    photo: photos.bathroom,
    intro: (
      <p>
        Bathroom renovations in Calgary, from a dated main bath to a full ensuite remodel: demolition, waterproofing,
        tile, vanity, fixtures and finishing. If you're also planning <Link href={hub.href}>kitchen remodeling</Link>,
        we can schedule both together.
      </p>
    ),
    schema: { name: "Bathroom renovation in Calgary", serviceType: "Bathroom renovation" },
    answer: {
      q: "What does a full bathroom renovation include?",
      a: "A full bathroom renovation usually includes demolition to the studs or subfloor, updated plumbing and electrical by licensed trades with permits, waterproofing behind the shower or tub, new floor and wall tile, and a new vanity, toilet, fixtures, exhaust fan and lighting. Moving walls and repairing water damage found behind old tile are normally quoted separately.",
    },
    priceKey: "bathroom",
    included: {
      heading: "What a full bathroom remodel covers",
      items: [
        "Planning the layout, fixtures and finishes with you",
        "Demolition down to the studs or subfloor as needed",
        "Plumbing and electrical by licensed trades, with permits",
        "Waterproofing behind the shower and tub",
        "Floor and wall tile",
        "Vanity, toilet, tub or shower, faucets and accessories",
        "Exhaust fan, lighting, paint and trim",
      ],
    },
    notIncluded: {
      heading: "Outside a standard bathroom job",
      items: [
        "Moving walls or making the room bigger (structural, building permit)",
        "Mould or water-damage remediation found behind walls (quoted when found)",
        "Custom glass shower enclosures (measured after tile)",
      ],
    },
    sections: [
      {
        heading: "Waterproofing is the part you never see",
        body: (
          <>
            <p>
              Tile and grout are not waterproof on their own. What keeps water out of your walls is the membrane
              behind them, the slope of the shower floor and how the joints are sealed. It's the most important
              step in a bathroom renovation, and the easiest one to cut corners on.
            </p>
            <p>
              We'll explain which waterproofing system we use for your shower and show you before tile covers it.
            </p>
          </>
        ),
      },
      {
        heading: "Tub-to-shower conversions",
        body: (
          <p>
            Swapping a rarely-used tub for a walk-in shower is one of the most common bathroom requests. It means
            changing the drain and valve location and building a properly sloped, waterproofed shower floor. If the
            home only has one tub, it's worth thinking about resale before removing it, and we'll talk that through.
          </p>
        ),
      },
    ],
    cost: {
      heading: "What does a bathroom renovation cost in Calgary?",
      body: (
        <>
          <p>
            The size of the room, the number and quality of fixtures, how much tile goes in, and whether anything
            moves (toilet, drain, shower valve) drive most of the cost. Custom glass and heated floors add more.
          </p>
          <p>
            Older bathrooms sometimes hide water damage behind the tile. We'll flag the risk up front and price any
            repairs before doing them.
          </p>
        </>
      ),
    },
    process: {
      heading: "How a bathroom remodel runs",
      steps: [
        { title: "Visit & plan", text: "We see the room, talk about what you want and agree a layout and finishes." },
        { title: "Order & permits", text: "Fixtures and tile are ordered; plumbing and electrical permits are taken out." },
        { title: "Demo & rough-in", text: "Old finishes come out. Plumbing and electrical are moved or updated and inspected." },
        { title: "Waterproof & tile", text: "The shower is waterproofed, then floors and walls are tiled." },
        { title: "Fixtures & finish", text: "Vanity, toilet, fixtures, lighting, fan and trim go in. Glass is measured and installed last." },
      ],
    },
    local: {
      heading: "Calgary bathrooms and the age of the house",
      body: (
        <>
          <p>
            Inner-city homes in communities like Mount Pleasant, Bridgeland or Bowness can date from the early or
            mid-1900s, and the 1960s–80s houses that make up much of Brentwood, Dalhousie, Acadia or Marlborough
            often still have original plumbing and no proper exhaust fan. Those are things we check before quoting.
          </p>
          <p>
            In Calgary, plumbing and electrical work in a bathroom renovation generally needs permits, and moving
            walls needs a building permit. We'll confirm what your project needs.
          </p>
        </>
      ),
    },
    related: {
      heading: "More renovation services",
      links: [
        hub,
        { href: "/home-renovation-calgary", label: "Home renovations in Calgary" },
        { href: "/kitchen-backsplash-calgary", label: "Tile backsplash installation" },
      ],
    },
    faqs: {
      heading: "Bathroom renovation questions",
      items: [
        {
          q: "Do I need a permit for a bathroom renovation in Calgary?",
          a: "Replacing fixtures like-for-like usually doesn't. Moving or adding plumbing and new electrical work generally needs permits, and changing walls needs a building permit. We confirm for your project.",
        },
        {
          q: "Can you convert my tub to a walk-in shower?",
          a: "Yes. It involves moving the drain and valve and building a waterproofed, sloped shower floor. If it's the only tub in the house, consider resale before removing it.",
        },
        {
          q: "Can I still use the bathroom during the renovation?",
          a: "Not usually, once demolition starts. If it's your only bathroom, tell us and we'll plan the schedule to keep a toilet working as much as possible.",
        },
        {
          q: "Do you do ensuites and basement bathrooms?",
          a: "Yes. Basement bathrooms often need extra planning for the drain, which may need a pump if it's below the sewer line.",
        },
      ],
    },
    cta: {
      title: "Let's plan your new bathroom",
      text: "Tell us about the bathroom and what isn't working. We'll come and look, talk through layout and finishes and give you a written estimate.",
    },
  },

  // ───────────────────────────────── HOME RENO ─────────────────────────────────
  {
    path: "/home-renovation-calgary",
    title: "Home Renovations Calgary | Interior Remodeling",
    description:
      "Home renovations in Calgary: interior remodeling, opening up walls, flooring, trim, paint and multi-room updates, managed by one team. Call (825) 454-7888.",
    h1: "Home Renovations in Calgary",
    eyebrow: "Interior remodeling",
    photo: photos.living,
    intro: (
      <p>
        Home renovations in Calgary for when the kitchen is just the start: opening up a main floor, new flooring
        throughout, trim, doors and paint, managed as one project alongside your{" "}
        <Link href={hub.href}>kitchen remodel</Link>.
      </p>
    ),
    schema: { name: "Home renovation in Calgary", serviceType: "Interior home renovation" },
    answer: {
      q: "Can you open up a kitchen to the living room?",
      a: "Usually, yes. A non-structural wall can be removed once any wiring, ducts or plumbing inside it are rerouted. A load-bearing wall needs a beam sized by an engineer and a City of Calgary building permit, which adds design time and cost. Opening up the main floor is a common project in Calgary homes built before the 1990s.",
    },
    priceKey: "homeRenovation",
    included: {
      heading: "What we take on in a home renovation",
      items: [
        "Main-floor updates, including opening up kitchens to living areas",
        "Flooring: hardwood, engineered, luxury vinyl and tile",
        "Interior doors, baseboards, casing and trim",
        "Drywall repair, texture removal and painting",
        "Lighting updates with a licensed electrician",
        "Coordinating permits and inspections where required",
      ],
    },
    notIncluded: {
      heading: "Usually a different kind of project",
      items: ["Additions and new builds", "Roofing, siding and exterior work", "Full basement developments (ask us, and we'll tell you honestly if it's a fit)"],
    },
    sections: [
      {
        heading: "Opening up the main floor",
        body: (
          <>
            <p>
              Many Calgary homes built before the 1990s have a separate kitchen, dining room and living room.
              Removing or opening a wall can transform how the house feels, but whether it's simple or involved
              depends on what the wall is carrying.
            </p>
            <p>
              Load-bearing walls need a beam sized by an engineer and a City of Calgary building permit. Walls can
              also hide ducts, plumbing stacks and wiring that need rerouting. We'll find out which you have before
              you commit to a plan.
            </p>
          </>
        ),
      },
      {
        heading: "Doing several rooms at once",
        body: (
          <p>
            Doing the kitchen, flooring and paint as one project means one schedule, one set of trades and only one
            round of dust. Flooring can run continuously under the new kitchen and into the living area, rather than
            stopping at an old cabinet line.
          </p>
        ),
      },
    ],
    cost: {
      heading: "What affects the cost of a multi-room renovation?",
      body: (
        <>
          <p>
            Scope is everything: how many rooms, whether walls move, the flooring you choose, and how much needs
            fixing behind the walls once they're open. Structural work and engineering add cost but are often what
            makes the biggest difference to how a home lives.
          </p>
          <p>We quote in stages, so you can see each part of the project and choose what to do now and what can wait.</p>
        </>
      ),
    },
    process: {
      heading: "How we run a larger renovation",
      steps: [
        { title: "Walk-through", text: "We walk the house with you and agree what's in scope." },
        { title: "Plan & engineer", text: "If walls are moving, an engineer specifies the beam, and drawings go in for the permit." },
        { title: "Schedule", text: "Materials are ordered and trades are booked in the right order." },
        { title: "Build", text: "Structural work, rough-ins, inspections, then finishes, room by room." },
        { title: "Walk-through & fixes", text: "We walk the finished job with you and fix anything that isn't right." },
      ],
    },
    local: {
      heading: "Renovating through a Calgary winter",
      body: (
        <>
          <p>
            Interior renovations carry on year-round in Calgary. Winter does affect some things: exterior
            penetrations (like a new range-hood vent), materials delivered in the cold, and hardwood that needs time
            to acclimatise to indoor humidity before it's laid.
          </p>
          <p>Chinooks can swing indoor humidity too, so we follow flooring manufacturers' acclimatisation guidelines rather than rushing installs.</p>
        </>
      ),
    },
    related: {
      heading: "Start with the kitchen",
      links: [
        hub,
        { href: "/bathroom-renovation-calgary", label: "Bathroom renovations" },
        { href: "/kitchen-renovation-cost-calgary", label: "Kitchen renovation costs" },
      ],
    },
    faqs: {
      heading: "Home renovation questions",
      items: [
        {
          q: "Can I live in the house during a renovation?",
          a: "Usually, yes. We plan the work so you keep a working bathroom and, where possible, a temporary kitchen setup. Bigger projects with wall removal can be dusty and loud for a few weeks.",
        },
        {
          q: "Do I need a permit to remove a wall in Calgary?",
          a: "Removing or altering a load-bearing wall needs a building permit and usually an engineer. Non-structural walls may still contain plumbing, ducts or wiring that need permits to move.",
        },
        {
          q: "Should I do the kitchen and flooring at the same time?",
          a: "Often it makes sense: flooring can run under and around the new kitchen without seams at the old cabinet line, and you only go through one disruptive project.",
        },
        {
          q: "Do you do basements?",
          a: "Ask us about your basement. Some projects are a good fit, and full basement developments are a different kind of job that we may refer out.",
        },
      ],
    },
    cta: {
      title: "Tell us about your home",
      text: "Describe what you'd like to change, room by room, or call us. We'll walk through the house with you and put together a written estimate.",
    },
  },
];

export const servicesByPath = new Map(services.map((s) => [s.path, s]));
