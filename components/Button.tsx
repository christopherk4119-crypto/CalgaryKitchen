import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "outline" | "outline-light" | "dark";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-[3px] px-6 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  // gold-deep keeps white text at WCAG AA (5.2:1)
  gold: "bg-gold-deep text-white hover:bg-gold-deeper focus-visible:outline-gold-deep",
  outline: "border border-charcoal/80 text-charcoal hover:bg-charcoal hover:text-white",
  "outline-light": "border border-white/70 text-white hover:bg-white hover:text-charcoal",
  dark: "bg-charcoal text-white hover:bg-black",
};

export function buttonClass(variant: Variant = "gold", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export default function Button({ variant = "gold", arrow = true, className = "", children, ...rest }: Props) {
  return (
    <Link className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow ? <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.75} /> : null}
    </Link>
  );
}
