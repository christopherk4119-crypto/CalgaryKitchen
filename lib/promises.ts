import { FileText, Hammer, MessageSquare, Users } from "lucide-react";

/**
 * "Why choose us" cards (homepage + About). These describe how the business works, not credentials.
 * NEEDS CONFIRMATION: the owner should confirm each one is true of how he works (see NEEDS-CONFIRMATION.md).
 */
export const promises = [
  { icon: FileText, title: "Written, itemised estimates", text: "You see what's included, and what isn't, before any work starts." },
  { icon: Users, title: "One team, one point of contact", text: "We coordinate the trades, so you're not chasing a plumber, electrician and tiler yourself." },
  { icon: MessageSquare, title: "Straight answers", text: "If a refresh will do the job, we'll say so. If something isn't worth the money, we'll tell you." },
  { icon: Hammer, title: "Kitchens are our focus", text: "Cabinets, counters, islands and backsplashes are most of what we do, so the details get the attention they need." },
];
