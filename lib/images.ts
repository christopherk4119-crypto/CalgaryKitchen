// STOCK PHOTOS — REPLACE WITH REAL PROJECT PHOTOS
// Max 8 stock photos, reused across the site. Sources in /public/images/CREDITS.md.
// Static imports give next/image the real width/height (no layout shift) and a blur placeholder.
import hero from "@/public/images/calgary-kitchen-renovation-hero.jpg";
import before from "@/public/images/kitchen-before-dated-oak-cabinets.jpg";
import after from "@/public/images/kitchen-after-bright-white-modern.jpg";
import shelves from "@/public/images/white-kitchen-open-wood-shelves.jpg";
import cabinets from "@/public/images/custom-wood-kitchen-cabinets.jpg";
import quartz from "@/public/images/quartz-countertop-backsplash-detail.jpg";
import island from "@/public/images/kitchen-island-seating.jpg";
import classic from "@/public/images/classic-cozy-kitchen.jpg";
import type { StaticImageData } from "next/image";

export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  hero: {
    src: hero,
    alt: "Bright modern kitchen with white cabinets, a large island with wood stools and black pendant lights",
  },
  before: {
    src: before,
    alt: "Dated kitchen with honey-oak cabinets, tiled counters and patterned wallpaper before a renovation",
  },
  after: {
    src: after,
    alt: "Bright white modern kitchen with shaker cabinets, a grey island and stainless steel appliances",
  },
  shelves: {
    src: shelves,
    alt: "White subway-tile kitchen wall with open floating wood shelves holding dishes and cookware",
  },
  cabinets: {
    src: cabinets,
    alt: "Floor-to-ceiling wood-grain and matte black kitchen cabinetry with a glass-front display unit",
  },
  quartz: {
    src: quartz,
    alt: "Close-up of a white quartz countertop with a brass faucet, wood stools and a tiled backsplash",
  },
  island: {
    src: island,
    alt: "White shaker-style kitchen with a quartz-topped island, wood panelling and bar stool seating",
  },
  classic: {
    src: classic,
    alt: "Cozy classic kitchen with a farmhouse sink, white subway tile, dark lower cabinets and warm wood accents",
  },
} satisfies Record<string, Photo>;
