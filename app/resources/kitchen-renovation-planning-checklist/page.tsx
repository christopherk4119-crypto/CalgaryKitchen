import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import { getArticle } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";

const article = getArticle("/resources/kitchen-renovation-planning-checklist/");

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
        { href: "#goals", label: "1. Define your goals" },
        { href: "#budget", label: "2. Set a realistic budget" },
        { href: "#layout", label: "3. Plan the layout" },
        { href: "#finishes", label: "4. Choose finishes" },
        { href: "#contractor", label: "5. Choose your contractor" },
        { href: "#timeline", label: "6. Understand the timeline" },
        { href: "#living-through-it", label: "7. Prepare to live through it" },
        { href: "#finish-line", label: "8. The finish line" },
      ]}
      related={[
        { href: "/kitchen-renovation-cost-calgary/", title: "Kitchen renovation costs", text: "What drives the cost of a Calgary kitchen renovation." },
        { href: "/kitchen-renovations/", title: "Kitchen renovations", text: "What's included when we renovate your kitchen." },
        { href: "/resources/ikea-vs-custom-kitchen-cabinets/", title: "IKEA vs custom cabinets", text: "Choose the right cabinets for your budget." },
        { href: "/resources/quartz-vs-granite-countertops/", title: "Quartz vs granite vs porcelain", text: "Choose the right countertop surface." },
      ]}
    >
      <p className="text-xl leading-relaxed text-charcoal">
        A kitchen renovation is a big project, but it doesn&apos;t have to be a stressful one. Most of the stress comes from decisions
        made too late, budgets that weren&apos;t realistic, and not knowing what to expect. This checklist walks you through the whole
        process in the order you&apos;ll need it.
      </p>

      <h2 id="goals">1. Define your goals</h2>
      <p>Before you look at a single cabinet door, get clear on why you&apos;re renovating.</p>
      <ul>
        <li>What frustrates you about your kitchen today? Make a list. Be specific.</li>
        <li>How do you use the kitchen? Daily cooking, big family meals, baking, entertaining, homework?</li>
        <li>How many people are in the kitchen at once at the busiest time of day?</li>
        <li>How long do you plan to stay in the home? This shapes how much it makes sense to invest.</li>
        <li>Collect photos of kitchens you love, and note what you like about each one.</li>
      </ul>

      <h2 id="budget">2. Set a realistic budget</h2>
      <p>
        A clear budget makes every later decision easier. Decide on a comfortable total, then plan to hold some of it back.
      </p>
      <ul>
        <li>
          <strong>Set a contingency.</strong> Keep 10 to 15 percent aside for surprises, especially in older homes.
        </li>
        <li>
          <strong>Decide your priorities.</strong> Which matters most: cabinets, countertops, appliances or layout changes?
        </li>
        <li>
          <strong>Remember the extras:</strong> appliances, lighting fixtures, hardware, flooring, paint, and eating out while your
          kitchen is out of action.
        </li>
        <li>
          <strong>Understand what drives cost.</strong> Our{" "}
          <Link href="/kitchen-renovation-cost-calgary/">Calgary kitchen renovation cost guide</Link> breaks it down.
        </li>
      </ul>

      <h3>Plan for what might be behind the walls</h3>
      <p>
        Every renovation has some unknowns until the old kitchen comes out. This is especially true in older homes, or homes that have
        been renovated before. Common discoveries include:
      </p>
      <ul>
        <li>Water damage under the sink or behind the dishwasher that has been slowly leaking for years</li>
        <li>Older wiring, or circuits that can&apos;t support modern appliances without upgrades</li>
        <li>A range hood that was never properly vented to the outside</li>
        <li>Floors that aren&apos;t level, or flooring that doesn&apos;t extend under the old cabinets</li>
        <li>Previous do-it-yourself work that needs to be corrected before new work can start</li>
      </ul>
      <p>
        None of these are reasons to panic. They&apos;re reasons to keep a contingency and to work with a contractor who tells you
        about problems promptly, explains your options and puts any change in writing before going ahead.
      </p>

      <h2 id="layout">3. Plan the layout</h2>
      <p>Layout is where function lives. It&apos;s also where costs can climb quickly.</p>
      <ul>
        <li>Will the sink, range and fridge stay where they are? Keeping them saves time and money.</li>
        <li>Do you want an island or peninsula? Check you&apos;ll have comfortable walkway clearance around it.</li>
        <li>Think in zones: prep, cooking, cleanup, storage and a landing spot for groceries.</li>
        <li>Plan storage for the things you actually own: tall cereal boxes, baking sheets, small appliances, recycling.</li>
        <li>Are any walls coming out? Structural changes need extra planning. We&apos;ll confirm what permits your project needs.</li>
      </ul>

      <h2 id="finishes">4. Choose your finishes</h2>
      <p>Make decisions early. Late changes are the most common cause of delays and budget creep.</p>
      <ul>
        <li>
          <strong>Appliances first.</strong> Their sizes determine your cabinet layout.
        </li>
        <li>
          <strong>Cabinets:</strong> IKEA, semi-custom or custom? Read{" "}
          <Link href="/resources/ikea-vs-custom-kitchen-cabinets/">IKEA vs semi-custom vs custom kitchen cabinets</Link>.
        </li>
        <li>
          <strong>Countertops:</strong> quartz, granite, porcelain or laminate? Read{" "}
          <Link href="/resources/quartz-vs-granite-countertops/">quartz vs granite vs porcelain countertops</Link>.
        </li>
        <li>
          <strong>Sink and faucet:</strong> undermount sinks need a solid-surface countertop.
        </li>
        <li>
          <strong>Backsplash, lighting, hardware and flooring:</strong> choose them together so they work as a set.
        </li>
      </ul>

      <h2 id="contractor">5. Choose your contractor</h2>
      <p>The right team matters more than any single material choice. When you talk to contractors, ask:</p>
      <ul>
        <li>Will I get a written, itemized quote? What&apos;s not included?</li>
        <li>Who will be my main point of contact during the project?</li>
        <li>Who does the plumbing and electrical work, and how are permits handled?</li>
        <li>Are you insured, and do you have WCB coverage?</li>
        <li>What&apos;s the expected schedule, and how will you keep me updated?</li>
        <li>How do you protect the rest of my home during the work?</li>
      </ul>
      <p>A good contractor will be happy to answer all of these clearly. If the answers are vague, take note.</p>

      <h2 id="timeline">6. Understand the timeline</h2>
      <p>Most kitchen renovations move through the same stages:</p>
      <ol>
        <li>
          <strong>Consultation and design.</strong> Measuring, layout, material choices and a written quote.
        </li>
        <li>
          <strong>Ordering.</strong> Cabinets and materials are ordered. This lead time is often the longest wait, and your kitchen
          stays usable during it.
        </li>
        <li>
          <strong>Demolition and rough-ins.</strong> The old kitchen comes out; plumbing and electrical are roughed in.
        </li>
        <li>
          <strong>Cabinets and countertops.</strong> Cabinets go in, then counters are templated, fabricated and installed.
        </li>
        <li>
          <strong>Finishing.</strong> Backsplash, lighting, fixtures, appliances and paint.
        </li>
        <li>
          <strong>Final walkthrough.</strong> Every detail checked together.
        </li>
      </ol>
      <p>
        A refresh might take a week or two on site; a full renovation takes several weeks of on-site work after materials arrive.
        You&apos;ll get a schedule for your specific project with your quote.
      </p>

      <h2 id="living-through-it">7. Prepare to live through it</h2>
      <ul>
        <li>Set up a temporary kitchen elsewhere: fridge, microwave, kettle, toaster oven or slow cooker.</li>
        <li>Stock up on easy meals and plan a few nights out.</li>
        <li>Clear the kitchen and nearby rooms completely before demolition day.</li>
        <li>Plan for pets and kids: there will be noise, dust and open doors.</li>
        <li>Agree on site access, working hours and where the crew can park and store materials.</li>
        <li>In a condo or townhome? Check building rules on hours, elevators and approvals early.</li>
      </ul>

      <h2 id="finish-line">8. The finish line</h2>
      <ul>
        <li>Walk through the finished kitchen with your contractor and note anything that needs attention.</li>
        <li>Test every drawer, door, appliance, light and faucet.</li>
        <li>Keep manuals, warranty information and paint colours together in one place.</li>
        <li>Ask how to care for your countertops and cabinet finishes.</li>
        <li>Then cook something, invite people over, and enjoy it.</li>
      </ul>
      <p>
        Ready to start? We&apos;re happy to walk you through every step of this list in your own kitchen. Learn more about our{" "}
        <Link href="/kitchen-renovations/">kitchen renovation services in Calgary</Link>, or{" "}
        <Link href="/contact/">request your free estimate</Link>.
      </p>
    </ArticleLayout>
  );
}
