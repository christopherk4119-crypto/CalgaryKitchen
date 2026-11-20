import { photos, type Photo } from "./images";

export type ArticleMeta = {
  path: string;
  title: string;
  /** ≤60 chars */
  metaTitle: string;
  description: string;
  excerpt: string;
  photo: Photo;
  datePublished: string;
  dateModified: string;
  readMinutes: number;
};

export const articles: ArticleMeta[] = [
  {
    path: "/resources/quartz-vs-granite-countertops/",
    title: "Quartz vs Granite vs Porcelain Countertops: Which Is Right for Your Calgary Kitchen?",
    metaTitle: "Quartz vs Granite vs Porcelain Countertops | Calgary",
    description:
      "Quartz, granite or porcelain? An honest comparison of durability, maintenance, heat resistance and looks for Calgary kitchens. Get expert advice, free.",
    excerpt: "An honest, side-by-side look at the three most popular countertop materials, and how to choose for the way you cook.",
    photo: photos.quartz,
    datePublished: "2026-11-20",
    dateModified: "2026-11-20",
    readMinutes: 6,
  },
  {
    path: "/resources/ikea-vs-custom-kitchen-cabinets/",
    title: "IKEA vs Semi-Custom vs Custom Kitchen Cabinets",
    metaTitle: "IKEA vs Semi-Custom vs Custom Kitchen Cabinets",
    description:
      "IKEA, semi-custom or custom kitchen cabinets? Compare quality, flexibility, lead times and value, and find the right fit for your Calgary kitchen.",
    excerpt: "What you actually get at each level of cabinetry, where each one shines, and the mistakes to avoid.",
    photo: photos.cabinets,
    datePublished: "2026-11-20",
    dateModified: "2026-11-20",
    readMinutes: 6,
  },
  {
    path: "/resources/kitchen-renovation-planning-checklist/",
    title: "Kitchen Renovation Planning Checklist: Timeline, Budget & What to Expect",
    metaTitle: "Kitchen Renovation Planning Checklist | Calgary",
    description:
      "A step-by-step kitchen renovation checklist: setting a budget, planning the layout, choosing finishes, timelines and living through the work. Start here.",
    excerpt: "Everything to think about before, during and after your kitchen renovation, in the order you'll need it.",
    photo: photos.island,
    datePublished: "2026-11-20",
    dateModified: "2026-11-20",
    readMinutes: 7,
  },
];

export const getArticle = (path: string) => {
  const a = articles.find((x) => x.path === path);
  if (!a) throw new Error(`Unknown article ${path}`);
  return a;
};
