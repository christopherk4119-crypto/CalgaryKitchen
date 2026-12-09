// STOCK PHOTOS (Unsplash) — used as illustrations only, never captioned or described as our projects.
// REPLACE WITH REAL PROJECT PHOTOS as soon as the owner supplies them (see NEEDS-CONFIRMATION.md).
// Each photo lives on the page it depicts. Sources: public/images/CREDITS.md
import hero from "@/public/images/white-kitchen-island-black-pendant-lights.webp";
import dated from "@/public/images/dated-kitchen-honey-oak-cabinets.webp";
import shaker from "@/public/images/bright-white-shaker-kitchen-grey-island.webp";
import subway from "@/public/images/white-subway-tile-backsplash-wood-shelves.webp";
import cabinets from "@/public/images/wood-and-black-built-in-kitchen-cabinets.webp";
import quartz from "@/public/images/white-quartz-countertop-brass-faucet.webp";
import island from "@/public/images/kitchen-island-quartz-top-bar-stools.webp";
import farmhouse from "@/public/images/farmhouse-kitchen-two-tone-cabinets.webp";
import bathroom from "@/public/images/modern-bathroom-freestanding-tub-grey-tile.webp";
import living from "@/public/images/open-plan-living-room-wood-feature-wall.webp";
import type { StaticImageData } from "next/image";

export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  hero: { src: hero, alt: "Bright kitchen with white cabinets, a white waterfall island, wood stools and three black pendant lights" },
  dated: { src: dated, alt: "Dated kitchen with honey-oak cabinets, tiled counters and patterned wallpaper" },
  shaker: { src: shaker, alt: "White shaker-style kitchen with a grey island, quartz counters and stainless steel appliances" },
  subway: { src: subway, alt: "White subway tile backsplash with two floating wood shelves holding dishes and cookware" },
  cabinets: { src: cabinets, alt: "Floor-to-ceiling wood-grain and matte black built-in kitchen cabinets with a glass display unit" },
  quartz: { src: quartz, alt: "White quartz countertop with a brass faucet, a bowl of fruit and wood bar stools" },
  island: { src: island, alt: "Kitchen island with a white quartz top, walnut panelling and wood bar stools, in front of white shaker cabinets" },
  farmhouse: { src: farmhouse, alt: "Farmhouse-style kitchen with a white apron sink, black lower cabinets, white subway tile and a stainless range hood" },
  bathroom: { src: bathroom, alt: "Modern bathroom with grey stone-look tile, a freestanding tub, two black vessel sinks and a wood vanity" },
  living: { src: living, alt: "Open-plan living room with a wood feature wall, grey sofa and the kitchen visible behind" },
} satisfies Record<string, Photo>;
