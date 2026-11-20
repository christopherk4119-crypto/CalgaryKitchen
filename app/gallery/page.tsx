import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import GalleryGrid, { type GalleryItem } from "@/components/GalleryGrid";
import RelatedLinks from "@/components/RelatedLinks";
import { photos } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

const path = "/gallery/";

export const metadata = buildMetadata({
  title: "Kitchen Renovation Ideas Calgary | Gallery",
  description:
    "Kitchen renovation ideas for Calgary homes: modern and classic kitchens, cabinets, countertops and before-and-after transformations. Start your project.",
  path,
});

// STOCK PHOTOS — REPLACE WITH REAL PROJECT PHOTOS
// REPLACE WITH REAL PROJECT PHOTOS: add real Calgary projects here (title, tags, alt text) as they're completed.
const items: GalleryItem[] = [
  { id: "hero", ...photos.hero, title: "Warm modern island kitchen", tags: ["Modern", "Countertops"] },
  { id: "after", ...photos.after, title: "Bright white kitchen (after)", tags: ["Before & After", "Modern"] },
  { id: "before", ...photos.before, title: "Dated oak kitchen (before)", tags: ["Before & After"] },
  { id: "cabinets", ...photos.cabinets, title: "Wood & black built-in cabinetry", tags: ["Modern", "Cabinets"] },
  { id: "island", ...photos.island, title: "Shaker kitchen with wood island", tags: ["Classic", "Countertops", "Cabinets"] },
  { id: "quartz", ...photos.quartz, title: "White quartz & brass details", tags: ["Countertops", "Modern"] },
  { id: "classic", ...photos.classic, title: "Cozy farmhouse kitchen", tags: ["Classic", "Cabinets"] },
  { id: "shelves", ...photos.shelves, title: "Open wood shelving", tags: ["Classic", "Cabinets"] },
];

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-line bg-sand">
        <div className="container-site py-14 md:py-20">
          <Breadcrumbs items={[{ name: "Gallery", path }]} />
          <p className="eyebrow mt-8">Ideas &amp; inspiration</p>
          <h1 className="mt-4 text-[clamp(2.1rem,1.4rem+2.6vw,3.4rem)] leading-[1.08] text-charcoal">Kitchen Renovation Gallery</h1>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Kitchen renovation ideas to help you picture what&apos;s possible in your Calgary home, from warm modern islands to classic
            shaker cabinets. Filter by style, and tap any photo to see it larger.
          </p>
          <p className="mt-3 max-w-2xl text-sm text-stone">
            These photos are for inspiration. We&apos;ll be adding our own completed projects here.
          </p>
        </div>
      </section>

      <section aria-label="Kitchen photos" className="bg-cream py-14 md:py-20">
        <div className="container-site">
          <GalleryGrid items={items} />
        </div>
      </section>

      <CtaBand title="Seen something you love? Let's make it yours." />
      <RelatedLinks
        links={[
          { href: "/kitchen-renovations/", title: "Kitchen renovations", text: "How we take a kitchen from idea to finished room." },
          { href: "/cabinets/", title: "Cabinets", text: "The styles and finishes behind these looks." },
          { href: "/countertops-backsplashes/", title: "Countertops", text: "Quartz, granite and porcelain, compared honestly." },
          { href: "/kitchen-renovation-cost-calgary/", title: "Cost guide", text: "What it takes to build a kitchen like these." },
        ]}
      />
    </>
  );
}
