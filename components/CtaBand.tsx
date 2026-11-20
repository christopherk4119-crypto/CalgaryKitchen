import { Phone } from "lucide-react";
import Button, { buttonClass } from "./Button";
import { site, telHref } from "@/lib/site";

export default function CtaBand({
  title = "Ready to talk about your kitchen?",
  text = "Tell us what you have in mind. We'll visit, listen, measure and give you a clear, written quote. No pressure and no surprises.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-charcoal py-20 text-white md:py-24" aria-label="Request an estimate">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold/20" />
      <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border border-gold/10" />
      <div className="container-site relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-light">Free, no-obligation estimate</p>
          <h2 className="mt-3 text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)] leading-tight text-white">{title}</h2>
          <p className="mt-4 text-white/75">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact/">Request an estimate</Button>
          <a href={telHref} className={buttonClass("outline-light")}>
            <Phone aria-hidden className="h-4 w-4" strokeWidth={1.75} /> {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
