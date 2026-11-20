import { FileText, Hammer, Heart, House, LampCeiling, Layers, LayoutPanelTop, MapPin, PencilRuler, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import type { Faq } from "./schema";

export const services: { title: string; text: string; href: string; icon: LucideIcon }[] = [
  { title: "Kitchen Renovations", text: "Complete kitchen remodels from design to finish.", href: "/kitchen-renovations/", icon: House },
  { title: "Cabinet Installation & Replacement", text: "Custom, semi-custom and IKEA options.", href: "/cabinets/", icon: LayoutPanelTop },
  { title: "Countertops & Backsplashes", text: "Quartz, granite, porcelain and more.", href: "/countertops-backsplashes/", icon: Layers },
  { title: "Plumbing & Electrical", text: "Safe, code-compliant upgrades.", href: "/kitchen-renovations/#plumbing-electrical", icon: Wrench },
  { title: "Lighting & Flooring", text: "Modern, functional solutions.", href: "/kitchen-renovations/#lighting-flooring", icon: LampCeiling },
  { title: "Design & Project Management", text: "A smooth, stress-free experience.", href: "/kitchen-renovations/#design-project-management", icon: PencilRuler },
];

export const trustItems: { label: string; icon: LucideIcon }[] = [
  { label: "Expert Craftsmanship", icon: Hammer },
  { label: "Local Calgary Team", icon: MapPin },
  { label: "Transparent Pricing", icon: FileText },
];

export const whyUs: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Local & Trusted", text: "Calgary-based with a reputation for quality.", icon: MapPin },
  { title: "Quality Workmanship", text: "Built to last with attention to detail.", icon: ShieldCheck },
  { title: "Clear Quotes", text: "No surprises. Transparent pricing.", icon: FileText },
  { title: "A Better Home Life", text: "Functional, beautiful kitchens for the way you live.", icon: Heart },
];

export const homeFaqs: Faq[] = [
  {
    q: "How long does a kitchen renovation take in Calgary?",
    a: "It depends on the scope. A refresh (paint, hardware, backsplash, lighting) can take a week or two. A full remodel usually runs several weeks of on-site work, plus lead time for cabinets and countertops before we start. We give you a written schedule with your quote, so you know what to expect before any demolition.",
  },
  {
    q: "How much does a kitchen renovation cost?",
    a: "Cost depends mostly on size, whether the layout changes, cabinet and countertop choices, and how much plumbing and electrical has to move. Our kitchen renovation cost guide explains each of these. For an exact number, we visit, measure and give you a written, itemized quote.",
  },
  {
    q: "Can I keep using my kitchen during the renovation?",
    a: "For most full remodels, not fully. We'll help you plan a temporary kitchen (often a fridge, microwave and kettle in another room) and we schedule the work tightly so the disruptive part is as short as possible. Smaller updates like a backsplash or new counters usually mean only a few days without a working kitchen.",
  },
  {
    q: "Do you handle permits?",
    a: "Some kitchen work, especially moving plumbing, adding circuits or changing walls, can require permits. We'll confirm what permits your project needs during the quote stage and explain how they fit into the schedule.",
  },
  {
    q: "Do you install IKEA kitchens?",
    a: "Yes. We install IKEA cabinets as well as semi-custom and custom cabinetry. IKEA can be a smart way to stretch your budget. We'll be honest about where it works well and where a semi-custom line might suit your space better.",
  },
  {
    q: "What areas do you serve?",
    a: "We work across Calgary (NW, NE, SW and SE) and in nearby communities including Airdrie, Cochrane, Chestermere and Okotoks. If you're just outside these areas, ask us. We'll tell you straight away if we can help.",
  },
];

export const areaSummaries = [
  { id: "calgary", name: "Calgary", text: "NW, NE, SW & SE" },
  { id: "airdrie", name: "Airdrie", text: "North of the city" },
  { id: "cochrane", name: "Cochrane", text: "West, toward the mountains" },
  { id: "chestermere", name: "Chestermere", text: "East of the city" },
  { id: "okotoks", name: "Okotoks", text: "South of the city" },
];
