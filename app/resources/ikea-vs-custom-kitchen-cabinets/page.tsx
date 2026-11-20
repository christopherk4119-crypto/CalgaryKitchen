import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import { getArticle } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";

const article = getArticle("/resources/ikea-vs-custom-kitchen-cabinets/");

export const metadata = buildMetadata({
  title: article.metaTitle,
  description: article.description,
  path: article.path,
  type: "article",
  publishedTime: article.datePublished,
  modifiedTime: article.dateModified,
});

export default function Page() {
  return (
    <ArticleLayout
      article={article}
      toc={[
        { href: "#three-levels", label: "The three levels" },
        { href: "#ikea", label: "IKEA cabinets" },
        { href: "#semi-custom", label: "Semi-custom cabinets" },
        { href: "#custom", label: "Custom cabinets" },
        { href: "#installation", label: "Why installation matters" },
        { href: "#mix", label: "Mixing and matching" },
        { href: "#mistakes", label: "Mistakes to avoid" },
      ]}
      related={[
        { href: "/cabinets/", title: "Cabinet installation", text: "Custom, semi-custom and IKEA cabinets installed in Calgary." },
        { href: "/kitchen-renovation-cost-calgary/", title: "Kitchen renovation costs", text: "How cabinet choice affects your total budget." },
        { href: "/kitchen-renovations/", title: "Kitchen renovations", text: "Full kitchen remodels, from layout to lighting." },
        { href: "/resources/quartz-vs-granite-countertops/", title: "Quartz vs granite vs porcelain", text: "Choose the right top for your new cabinets." },
      ]}
    >
      <p className="text-xl leading-relaxed text-charcoal">
        Cabinets are usually the single biggest decision, and the biggest line item, in a kitchen renovation. They decide how your
        kitchen looks, how much it stores and how it holds up to years of slamming drawers. Here&apos;s a plain-language guide to IKEA,
        semi-custom and custom kitchen cabinets, so you can choose with your eyes open.
      </p>

      <h2 id="three-levels">The three levels at a glance</h2>
      <ul>
        <li>
          <strong>IKEA (ready-to-assemble):</strong> standard sizes, flat-packed, assembled on site. Best value.
        </li>
        <li>
          <strong>Semi-custom:</strong> built to order from a catalogue of sizes and options, with many modifications available.
          The sweet spot for most homes.
        </li>
        <li>
          <strong>Custom:</strong> built to the exact dimensions of your kitchen, in any style or finish. Maximum flexibility, at a
          premium.
        </li>
      </ul>
      <p>
        There&apos;s no single &quot;best&quot; choice. A beautifully installed IKEA kitchen can look better than a poorly installed custom
        one. The right answer depends on your space, your budget and how long you&apos;ll stay in the home.
      </p>

      <h2 id="ikea">IKEA kitchen cabinets</h2>
      <p>
        IKEA kitchens have come a long way. The current systems have strong, well-engineered hinges and drawer runners, plenty of
        interior organizers, and a range of door styles. You can also buy third-party doors and panels made to fit IKEA boxes, which can
        give them a much more custom look.
      </p>
      <h3>Where IKEA shines</h3>
      <ul>
        <li>Budget-conscious remodels where you&apos;d rather put money into counters or appliances</li>
        <li>Modern, flat-panel styles with simple, rectangular layouts</li>
        <li>Rentals, basement suites and secondary kitchens</li>
      </ul>
      <h3>The trade-offs</h3>
      <ul>
        <li>
          <strong>Fixed sizes.</strong> Odd wall lengths need filler panels, and bulkheads or sloped ceilings can be awkward.
        </li>
        <li>
          <strong>Particleboard boxes.</strong> Fine in normal use, but they don&apos;t forgive long-term leaks under a sink or
          dishwasher.
        </li>
        <li>
          <strong>Installation makes or breaks it.</strong> Levelling, scribing panels to walls and lining up doors is what makes an
          IKEA kitchen look high-end.
        </li>
      </ul>

      <h2 id="semi-custom">Semi-custom cabinets</h2>
      <p>
        Semi-custom cabinets are built to order from a manufacturer&apos;s range of sizes, styles and finishes. Most lines allow
        modifications such as reduced depths, taller uppers, special end panels and a wide choice of painted and stained finishes.
      </p>
      <h3>Where semi-custom shines</h3>
      <ul>
        <li>Most family kitchens: it&apos;s the best balance of price, quality and flexibility</li>
        <li>Shaker, transitional and classic styles with painted or stained finishes</li>
        <li>Kitchens that need a few non-standard sizes, but not everything made to measure</li>
      </ul>
      <h3>The trade-offs</h3>
      <ul>
        <li>
          <strong>Longer lead time</strong> than IKEA, because cabinets are built after you order.
        </li>
        <li>
          <strong>Still based on standard increments,</strong> so very unusual spaces may still need fillers.
        </li>
      </ul>

      <h2 id="custom">Custom cabinets</h2>
      <p>
        Custom cabinets are made specifically for your kitchen, usually by a local cabinet shop. Every box is sized to your walls,
        ceiling height and appliances, and the finish can be anything from painted shaker to rift-cut oak to high-gloss lacquer.
      </p>
      <h3>Where custom shines</h3>
      <ul>
        <li>Full renovations where you plan to stay for a long time</li>
        <li>Floor-to-ceiling storage, furniture-style islands, integrated appliances and unusual layouts</li>
        <li>Older homes with walls and floors that aren&apos;t quite square</li>
      </ul>
      <h3>The trade-offs</h3>
      <ul>
        <li>
          <strong>Highest cost</strong> and the longest lead time.
        </li>
        <li>
          <strong>Decisions come early.</strong> Once the shop starts building, changes are expensive.
        </li>
        <li>
          <strong>Quality varies by shop.</strong> Ask about box material, finishing process and hardware.
        </li>
      </ul>

      <h2 id="installation">Why installation matters as much as the cabinets</h2>
      <p>
        Here&apos;s something cabinet showrooms don&apos;t always say: the same cabinets can look average or exceptional depending on who
        installs them. That&apos;s true at every level, from IKEA to fully custom.
      </p>
      <p>A careful installation includes:</p>
      <ul>
        <li>
          <strong>Levelling and shimming.</strong> Few floors and walls are perfectly flat, especially in older homes. Cabinets have to
          be levelled to each other, not just to the floor, or doors won&apos;t line up and countertops won&apos;t sit right.
        </li>
        <li>
          <strong>Scribing.</strong> Filler strips and end panels are cut to follow the real shape of your walls, so there are no
          uneven gaps.
        </li>
        <li>
          <strong>Secure fastening.</strong> Uppers are anchored into studs or proper blocking, because a full cabinet of dishes is heavy.
        </li>
        <li>
          <strong>Door and drawer adjustment.</strong> Consistent, tight reveals between every door and drawer front are what make a
          kitchen look finished.
        </li>
        <li>
          <strong>Finishing trim.</strong> Crown moulding, light rails and toe kicks that hide fasteners and tie everything together.
        </li>
      </ul>
      <p>
        When you compare quotes, ask what&apos;s included in installation, not just what the cabinets cost. A low install price that
        skips these steps usually shows in the finished kitchen.
      </p>

      <h2 id="mix">Mixing and matching: often the smartest option</h2>
      <p>You don&apos;t have to pick just one level. Some of the best-value kitchens combine them:</p>
      <ul>
        <li>IKEA boxes with premium third-party doors and panels</li>
        <li>Semi-custom perimeter cabinets with a custom island as the showpiece</li>
        <li>Standard cabinets in the kitchen, with custom built-ins for a pantry or coffee bar</li>
      </ul>
      <p>
        Wondering what each approach means for your budget? Our{" "}
        <Link href="/kitchen-renovation-cost-calgary/">kitchen renovation cost guide for Calgary</Link> explains how cabinets fit into the
        total cost of a project.
      </p>

      <h3>A note on lead times</h3>
      <p>
        Cabinet lead time often decides when your renovation can actually start. IKEA stock items can be available quickly (when
        they&apos;re in stock), while semi-custom and custom cabinets are built after you order. We confirm lead times before scheduling
        demolition, so you&apos;re not left without a kitchen while you wait for boxes to arrive.
      </p>

      <h2 id="mistakes">Common cabinet mistakes to avoid</h2>
      <ol>
        <li>
          <strong>Choosing cabinets before appliances.</strong> Fridge, range and dishwasher sizes determine your cabinet layout.
          Choose appliances first.
        </li>
        <li>
          <strong>Too many lower doors.</strong> Deep drawers are far easier to use for pots, pans and dishes.
        </li>
        <li>
          <strong>Ignoring the space above the uppers.</strong> Taking cabinets to the ceiling adds storage and removes a dust shelf.
        </li>
        <li>
          <strong>Skimping on hardware.</strong> Soft-close hinges and full-extension drawers are worth it at every price point.
        </li>
        <li>
          <strong>Forgetting the lighting.</strong> Under-cabinet lighting needs to be planned before installation so the wiring is
          hidden. See <Link href="/kitchen-renovations/#lighting-flooring">lighting and flooring</Link>.
        </li>
      </ol>
      <p>
        Not sure which cabinets suit your kitchen? We install IKEA, semi-custom and custom cabinetry, so we don&apos;t have a reason to
        push one over another. Learn more about our{" "}
        <Link href="/cabinets/">kitchen cabinet installation and replacement</Link>, or{" "}
        <Link href="/contact/">request a free estimate</Link> and we&apos;ll talk it through in your kitchen.
      </p>
    </ArticleLayout>
  );
}
