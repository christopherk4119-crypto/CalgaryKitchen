import Link from "next/link";
import { Phone } from "lucide-react";
import { buttonClass } from "./Button";
import { site, telHref } from "@/lib/site";

/** Primary call button (largest, highest contrast) + secondary estimate link. Used at the top of every page. */
export default function CallButtons({ light = false, estimateHref = "#estimate" }: { light?: boolean; estimateHref?: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <a
        href={telHref}
        className="inline-flex items-center justify-center gap-3 rounded-[3px] bg-gold-deep px-7 py-[1.1rem] font-heading text-xl font-semibold text-white shadow-lg transition-colors hover:bg-gold-deeper md:text-2xl"
      >
        <Phone aria-hidden className="h-6 w-6" strokeWidth={2.25} /> Call {site.phone}
      </a>
      <Link href={estimateHref} className={buttonClass(light ? "outline-light" : "outline", "!py-[1.1rem]")}>
        Get a Free Estimate
      </Link>
    </div>
  );
}
