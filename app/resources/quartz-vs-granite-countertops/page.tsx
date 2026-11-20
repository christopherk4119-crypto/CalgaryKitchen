import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import { getArticle } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";

const article = getArticle("/resources/quartz-vs-granite-countertops/");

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
        { href: "#short-answer", label: "The short answer" },
        { href: "#quartz", label: "Quartz" },
        { href: "#granite", label: "Granite" },
        { href: "#porcelain", label: "Porcelain" },
        { href: "#comparison", label: "Side-by-side comparison" },
        { href: "#care", label: "Caring for each surface" },
        { href: "#other-options", label: "Marble, laminate & butcher block" },
        { href: "#choosing", label: "How to choose" },
      ]}
      related={[
        { href: "/countertops-backsplashes/", title: "Countertop installation", text: "Countertops and backsplashes, installed in Calgary." },
        { href: "/kitchen-renovation-cost-calgary/", title: "Kitchen renovation costs", text: "How countertops fit into your overall budget." },
        { href: "/cabinets/", title: "Cabinets", text: "Make sure your cabinets can carry a stone top." },
        { href: "/resources/kitchen-renovation-planning-checklist/", title: "Planning checklist", text: "When to choose countertops in your renovation timeline." },
      ]}
    >
      <p className="text-xl leading-relaxed text-charcoal">
        Choosing a countertop is one of the most exciting decisions in a kitchen renovation, and one of the most confusing. Walk into
        any showroom and you&apos;ll hear that every material is the best. Here&apos;s an honest comparison of quartz, granite and
        porcelain, the three surfaces Calgary homeowners ask us about most.
      </p>

      <h2 id="short-answer">The short answer</h2>
      <ul>
        <li>
          <strong>Choose quartz</strong> if you want a consistent, low-maintenance surface that shrugs off stains, and you&apos;re happy
          to use trivets for hot pans.
        </li>
        <li>
          <strong>Choose granite</strong> if you love the depth and uniqueness of natural stone and don&apos;t mind sealing it every so
          often.
        </li>
        <li>
          <strong>Choose porcelain</strong> if you want maximum resistance to heat, scratches and sunlight, and a slim, modern look.
        </li>
      </ul>
      <p>All three are excellent choices. The right one depends on how you cook, how much care you&apos;ll give it, and the look you want.</p>

      <h2 id="quartz">Quartz: consistent and low-maintenance</h2>
      <p>
        Quartz countertops are engineered: crushed natural quartz bound with resins and pigments. That&apos;s what makes them so
        consistent. The sample you pick is what you get, slab after slab.
      </p>
      <h3>What we like</h3>
      <ul>
        <li>
          <strong>Non-porous.</strong> Coffee, wine and turmeric wipe off. No sealing, ever.
        </li>
        <li>
          <strong>Consistent.</strong> Easy to match across a long run or an island, with predictable seams.
        </li>
        <li>
          <strong>Huge choice.</strong> Clean whites, soft greys and very convincing marble looks without marble&apos;s fussiness.
        </li>
      </ul>
      <h3>What to know</h3>
      <ul>
        <li>
          <strong>Heat.</strong> The resins can scorch or discolour if you put a very hot pan straight on it. Use trivets.
        </li>
        <li>
          <strong>Sunlight.</strong> Quartz isn&apos;t meant for outdoor kitchens, and long exposure to strong direct sun can affect some
          colours.
        </li>
        <li>
          <strong>Less &quot;natural&quot; variation.</strong> To some eyes, the consistency can look less organic than real stone.
        </li>
      </ul>

      <h2 id="granite">Granite: natural, tough and one of a kind</h2>
      <p>
        Granite is quarried natural stone, cut into slabs and polished. No two slabs are the same, and that&apos;s exactly why people
        love it.
      </p>
      <h3>What we like</h3>
      <ul>
        <li>
          <strong>Heat tolerant.</strong> Granite handles hot cookware much better than quartz (though we&apos;d still use a trivet).
        </li>
        <li>
          <strong>Very hard.</strong> Resists scratches from everyday use.
        </li>
        <li>
          <strong>Genuinely unique.</strong> Real depth, movement and crystals you can&apos;t fake.
        </li>
      </ul>
      <h3>What to know</h3>
      <ul>
        <li>
          <strong>Sealing.</strong> Granite is porous to varying degrees. A periodic sealer keeps oils and wine from soaking in. It&apos;s
          a simple job, but it does need doing.
        </li>
        <li>
          <strong>Slab variation.</strong> The small sample won&apos;t tell you everything. Choose your actual slabs whenever possible.
        </li>
        <li>
          <strong>Busier looks.</strong> Some granites have strong patterns that can date a kitchen. Calmer, honed or leathered finishes
          feel more current.
        </li>
      </ul>

      <h2 id="porcelain">Porcelain: the durable newcomer</h2>
      <p>
        Large-format porcelain (sometimes called sintered stone) is made by pressing and firing minerals at very high temperatures. The
        result is a dense, tough slab, often thinner than quartz or granite.
      </p>
      <h3>What we like</h3>
      <ul>
        <li>
          <strong>Heat, scratch and UV resistant.</strong> Probably the most durable everyday surface of the three.
        </li>
        <li>
          <strong>Non-porous.</strong> No sealing, very hygienic.
        </li>
        <li>
          <strong>Sleek profiles.</strong> Thin edges and matching full-height backsplashes look very modern.
        </li>
      </ul>
      <h3>What to know</h3>
      <ul>
        <li>
          <strong>Edges and corners can chip</strong> if hit hard, and chips are harder to repair invisibly.
        </li>
        <li>
          <strong>Specialist fabrication.</strong> Cutting and installing porcelain takes experience. Choose an installer who works with
          it regularly.
        </li>
        <li>
          <strong>Printed pattern.</strong> On many slabs the pattern is on the surface, so edges may not show the same veining.
        </li>
      </ul>

      <h2 id="comparison">Side-by-side comparison</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">Quartz</th>
              <th scope="col">Granite</th>
              <th scope="col">Porcelain</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Stain resistance</th>
              <td>Excellent</td>
              <td>Good when sealed</td>
              <td>Excellent</td>
            </tr>
            <tr>
              <th scope="row">Heat resistance</th>
              <td>Fair: use trivets</td>
              <td>Very good</td>
              <td>Excellent</td>
            </tr>
            <tr>
              <th scope="row">Scratch resistance</th>
              <td>Very good</td>
              <td>Very good</td>
              <td>Excellent</td>
            </tr>
            <tr>
              <th scope="row">Maintenance</th>
              <td>Wipe clean</td>
              <td>Wipe clean + periodic sealing</td>
              <td>Wipe clean</td>
            </tr>
            <tr>
              <th scope="row">Look</th>
              <td>Consistent, clean</td>
              <td>Natural, unique</td>
              <td>Sleek, modern</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Wondering how these compare on price? Costs vary with the specific product, thickness, edge and how many cut-outs your kitchen
        needs. Our <Link href="/kitchen-renovation-cost-calgary/">Calgary kitchen renovation cost guide</Link> explains how countertops
        fit into the overall budget.
      </p>

      <h2 id="care">Caring for each surface</h2>
      <p>Whichever you choose, a few simple habits will keep it looking new for years.</p>
      <h3>Quartz</h3>
      <p>
        Wipe with warm water and a mild dish soap. Avoid harsh cleaners with bleach or high-alkaline degreasers, which can dull the
        surface over time. Always use a trivet under hot pans, slow cookers and electric griddles. Their steady heat is harder on quartz
        than a quick pot set down for a second.
      </p>
      <h3>Granite</h3>
      <p>
        Clean with a pH-neutral stone cleaner or mild soap. Test the seal now and then by leaving a few drops of water on the surface:
        if they darken the stone after several minutes, it&apos;s time to reseal. Wipe up oils, wine and citrus promptly, especially on
        lighter-coloured granite.
      </p>
      <h3>Porcelain</h3>
      <p>
        Porcelain is the easiest of the three: almost any non-abrasive household cleaner works. The thing to watch is impact. Be careful
        dropping heavy pots or cast iron on edges and corners, and choose an edge profile that suits a busy kitchen.
      </p>

      <h2 id="other-options">What about marble, laminate and butcher block?</h2>
      <p>
        <strong>Marble</strong> is beautiful but soft and porous. It etches from lemon juice and wine, and it will patina over time.
        Some people love that lived-in look; others find it stressful. <strong>Laminate</strong> has improved enormously and is a sensible
        budget choice, though it doesn&apos;t handle heat or standing water at the seams. <strong>Butcher block</strong> brings warmth,
        and works especially well on an island or coffee bar, but it needs regular oiling and care around the sink.
      </p>

      <h2 id="choosing">How to choose: four questions to ask yourself</h2>
      <ol>
        <li>
          <strong>Where do hot pans go in your kitchen?</strong> If the answer is &quot;straight on the counter&quot;, lean toward
          granite or porcelain.
        </li>
        <li>
          <strong>Will you really reseal stone?</strong> If not, quartz or porcelain will keep looking better for longer.
        </li>
        <li>
          <strong>Does your kitchen get strong direct sun?</strong> Big south- or west-facing windows favour porcelain or granite.
        </li>
        <li>
          <strong>What look do you love?</strong> Calm and consistent (quartz), natural and unique (granite), or minimal and modern
          (porcelain)?
        </li>
      </ol>
      <p>
        One more thing: stone and porcelain are heavy. If you&apos;re keeping your existing cabinets, make sure they&apos;re solid and
        level enough to carry a new top. We check this on every countertop job. Learn more about{" "}
        <Link href="/cabinets/">cabinet replacement and installation</Link>.
      </p>
      <p>
        Still undecided? Bring your questions (and your cooking habits) to a free consultation. We&apos;ll bring samples and an honest
        opinion. See our <Link href="/countertops-backsplashes/">countertop and backsplash installation</Link> service, or{" "}
        <Link href="/contact/">request a free estimate</Link>.
      </p>
    </ArticleLayout>
  );
}
