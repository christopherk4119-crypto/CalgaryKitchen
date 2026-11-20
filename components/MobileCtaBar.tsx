import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { telHref } from "@/lib/site";

/** Sticky bottom bar on phones: the two actions that matter. */
export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-black/10 bg-white shadow-[0_-6px_20px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)] lg:hidden">
      <a
        href={telHref}
        className="flex items-center justify-center gap-2 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-charcoal"
      >
        <Phone aria-hidden className="h-4 w-4 text-gold-deep" strokeWidth={1.75} /> Call Now
      </a>
      <Link
        href="/contact/"
        className="flex items-center justify-center gap-2 bg-gold-deep py-4 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-white"
      >
        <FileText aria-hidden className="h-4 w-4" strokeWidth={1.75} /> Free Estimate
      </Link>
    </div>
  );
}
