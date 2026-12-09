import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { telHref } from "@/lib/site";

/** Sticky bottom bar on phones and tablets, on every page: Call (primary) + Get Estimate. */
export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-black/10 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(0,0,0,0.08)] lg:hidden">
      <a href={telHref} className="flex min-h-[56px] items-center justify-center gap-2 bg-gold-deep text-[0.85rem] font-bold uppercase tracking-[0.12em] text-white">
        <Phone aria-hidden className="h-4 w-4" strokeWidth={2.25} /> Call Now
      </a>
      <Link href="/contact#estimate" className="flex min-h-[56px] items-center justify-center gap-2 text-[0.85rem] font-semibold uppercase tracking-[0.12em] text-charcoal">
        <FileText aria-hidden className="h-4 w-4 text-gold-deep" strokeWidth={1.75} /> Get Estimate
      </Link>
    </div>
  );
}
